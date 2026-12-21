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

  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt
  const image = post.mainImage?.asset
    ? [urlFor(post.mainImage).width(1200).height(630).url()]
    : []

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      publishedTime: post.publishedAt,
      images: image,
    },
    twitter: { card: 'summary_large_image', title, description, images: image },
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
          unoptimized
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { '@type': 'Person', name: post.author?.name },
    image: post.mainImage?.asset
      ? urlFor(post.mainImage).width(1200).height(630).url()
      : undefined,
    mainEntityOfPage: `${siteUrl}/blog/${slug}`,
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
  href="/blog"
  className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="h-4 w-4 transition-transform group-hover:-translate-x-1"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
      clipRule="evenodd"
    />
  </svg>
  Back to blog
</Link>

      {post.categories?.[0] && (
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {post.categories[0]}
        </p>
      )}
      <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-slate-500">
  By {post.author?.name}
  {post.publishedAt && (
    <> · {new Date(post.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'long' })}</>
  )}
</p>

      {post.mainImage?.asset && (
        <Image
          src={urlFor(post.mainImage).width(1200).height(630).url()}
          alt={post.mainImage.alt || post.title}
          width={1200}
          height={630}
          priority
          unoptimized
          className="mt-8 h-auto w-full rounded-2xl"
        />
      )}

      <div className="prose prose-lg prose-slate mt-10 max-w-none prose-a:text-indigo-600">
        <PortableText value={post.body} components={components} />
      </div>
    </article>
  )
}