import Link from 'next/link'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/image'

export default function PostCard({ post }: { post: any }) {
  return (
    <article className="group overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/blog/${post.slug}`}>
        {post.mainImage && (
          <div className="overflow-hidden">
            <Image
              src={urlFor(post.mainImage).width(800).height(480).url()}
              alt={post.mainImage.alt || post.title}
              width={800}
              height={480}
              className="aspect-[5/3] w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="p-5">
          {post.categories?.[0] && (
            <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              {post.categories[0]}
            </span>
          )}
          <h3 className="mt-2 text-lg font-bold leading-snug">{post.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-slate-600">{post.excerpt}</p>
          <p className="mt-4 text-xs text-slate-400">
            {post.author} · {new Date(post.publishedAt).toLocaleDateString('en-GB', { dateStyle: 'medium' })}
          </p>
        </div>
      </Link>
    </article>
  )
}
