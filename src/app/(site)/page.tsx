import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { POSTS_QUERY } from '@/sanity/lib/queries'
import PostCard from '@/components/PostCard'

export const revalidate = 60

export default async function Home() {
  const posts = await client.fetch(POSTS_QUERY)

  return (
    <>
      <section className="bg-gradient-to-b from-indigo-50 to-white py-20 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Explore the Future of Technology
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Stay updated with the latest technology trends, Artificial Intelligence, digital innovations, smart gadgets, and ideas shaping our future.
          </p>
          <Link
            href="/blog"
            className="mt-8 inline-block rounded-full bg-indigo-600 px-7 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Explore Blogs →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-8 text-2xl font-bold">Latest articles</h2>
        {posts.length === 0 ? (
          <p className="text-slate-500">No posts published yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((p: any) => (
              <PostCard key={p._id} post={p} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}