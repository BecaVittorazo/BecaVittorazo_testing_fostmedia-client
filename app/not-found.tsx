import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="container-page py-section text-center">
      <h1 className="mb-stack text-h1 font-bold">Page not found</h1>
      <p className="mb-block">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex justify-center gap-inline">
        <Link href="/" className="text-brand underline underline-offset-4">
          Home
        </Link>
        <Link href="/blog" className="text-brand underline underline-offset-4">
          Blog
        </Link>
        <Link href="/industry" className="text-brand underline underline-offset-4">
          Industry
        </Link>
      </div>
    </section>
  )
}
