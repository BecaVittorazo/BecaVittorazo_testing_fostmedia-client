import React from "react"
import type { Metadata } from "next"
import { getPages } from "@/utils/getPages"
import createShareMetadata from "@/lib/metadata"

export const metadata: Metadata = createShareMetadata({
  title: "Code of Conduct",
  description: "The standards of behaviour expected across FOST Media events, content and community spaces.",
  url: "/code-of-conduct",
})

export default async function page() {
  const data = await getPages("code-of-conduct")

  return (
    <section className="">
      <div className="container-page pt-block pb-section">
        <div
          dangerouslySetInnerHTML={{ __html: data.Content }}
          id="post-content"
          className="mt-block article"
        />
      </div>
    </section>
  )
}
