import React from "react"
import type { Metadata } from "next"
import { TextLink } from "../../components/ui"
import createShareMetadata from "@/lib/metadata"

export const metadata: Metadata = createShareMetadata({
  title: "Creators",
  description: "Meet the contributing writers and analysts behind FOST Media.",
  url: "/creator",
  // Placeholder page with no content yet — keep it out of search results.
  noIndex: true,
})

export default function page() {
  return (
    <div className="container-page pt-block pb-section">
      <TextLink href="/blog" tone="fg">
        <span aria-hidden="true">←</span> Back to Blog
      </TextLink>
    </div>
  )
}
