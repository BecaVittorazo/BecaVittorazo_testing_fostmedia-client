import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="mx-auto max-w-screen-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold mb-4">Page not found</h1>
      <p className="mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex justify-center gap-6">
        <Link href="/" className="underline">
          Home
        </Link>
        <Link href="/blog" className="underline">
          Blog
        </Link>
        <Link href="/industry" className="underline">
          Industry
        </Link>
      </div>
    </section>
  )
}
