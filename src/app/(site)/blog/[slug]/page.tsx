import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { POST_QUERY, POSTS_QUERY } from '@/sanity/lib/queries'

export const revalidate = 60

export async function generateStaticParams() {
  const posts = await client.fetch(POSTS_QUERY)
  return posts.map((p: any) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await client.fetch(POST_QUERY, { slug })
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.mainImage?.asset
        ? [urlFor(post.mainImage).width(1200).height(630).url()]
        : [],
    },
  }
}

const components = {
  types: {
    image: ({ value }: any) =>
      value?.asset ? (
        <Image
          src={urlFor(value).width(1200).url()}
          alt={value.alt || ''}
          width={1200}
          height={700}
          className="my-8 h-auto w-full rounded-xl"
        />
      ) : null,
  },
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await client.fetch(POST_QUERY, { slug })
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/blog" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Back to blog
      </Link>

      {post.categories?.[0] && (
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {post.categories[0]}
        </p>
      )}
      <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-slate-500">
        By {post.author?.name} ·{' '}
        {new Date(post.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' })}
      </p>

      {post.mainImage?.asset && (
        <Image
          src={urlFor(post.mainImage).width(1200).height(630).url()}
          alt={post.mainImage.alt || post.title}
          width={1200}
          height={630}
          priority
          className="mt-8 h-auto w-full rounded-2xl"
        />
      )}

      <div className="prose prose-lg prose-slate mt-10 max-w-none prose-a:text-indigo-600">
        <PortableText value={post.body} components={components} />
      </div>
    </article>
  )
}