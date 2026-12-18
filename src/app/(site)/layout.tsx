import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'


export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold tracking-tight">
            TECH<span className="text-indigo-600">BLOGS</span>
          </Link>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-indigo-600">Home</Link>
            <Link href="/blog" className="hover:text-indigo-600">Blog</Link>
          </div>
        </nav>
      </header>
      <main className="min-h-[70vh]">{children}</main>
      <footer className="mt-16 border-t py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Tech Blogs. All rights reserved.
      </footer>
      <Analytics />
    </>
  )
  
}