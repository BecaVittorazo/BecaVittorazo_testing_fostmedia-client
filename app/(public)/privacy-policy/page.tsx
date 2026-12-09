import React from "react"
import type { Metadata } from "next"
import { getPages } from "@/utils/getPages"
import createShareMetadata from "@/lib/metadata"

export const metadata: Metadata = createShareMetadata({
  title: "Privacy Policy",
  description: "How FOST Media collects, uses and protects your personal data.",
  url: "/privacy-policy",
})

export default async function page() {
  const data = await getPages("privacy-policy")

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
