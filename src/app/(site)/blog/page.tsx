import type { Metadata } from 'next'
import { client } from '@/sanity/lib/client'
import { POSTS_QUERY } from '@/sanity/lib/queries'
import PostCard from '@/components/PostCard'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Blog',
  description: 'All our latest articles, guides and insights.',
}

export default async function BlogPage() {
  const posts = await client.fetch(POSTS_QUERY)

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Blog</h1>
      <p className="mt-3 text-slate-600">All our latest articles, guides and insights.</p>

      {posts.length === 0 ? (
        <p className="mt-10 text-slate-500">No posts published yet.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p: any) => (
            <PostCard key={p._id} post={p} />
          ))}
        </div>
      )}
    </section>
  )
}