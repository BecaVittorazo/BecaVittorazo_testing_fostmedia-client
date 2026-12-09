import React from "react"
import type { Metadata } from "next"
import ShareWidget from "@/app/components/Share"
import { ArticleFeed } from "@/app/components/sections/ArticleFeed"
import createShareMetadata from "@/lib/metadata"

interface PageProps {
  params: Promise<{ creator: string }>
}

// "mark-boyd" / "mark%20boyd" -> "Mark Boyd"
const displayName = (slug: string) =>
  decodeURIComponent(slug)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { creator } = await params
  const name = displayName(creator)

  return createShareMetadata({
    title: name,
    description: `Articles and insights by ${name} on FOST Media.`,
    url: `/creator/${creator}`,
    // The bio below is hard-coded for every creator, so these pages would be
    // duplicate content. Keep them out of the index until bios come from the CMS.
    noIndex: true,
  })
}

const AuthorProfile = async ({ params }: PageProps) => {
  const { creator } = await params

  return (
    <section>
      <div className="container-page my-block flex flex-col gap-card rounded-card border border-ink-border bg-ink p-card md:flex-row md:gap-block">
        {/* Author Image */}
        <div className="flex-shrink-0">
          <img
            src="/avatar.jpg" // Replace with the actual image source
            alt={displayName(creator)}
            className="h-48 w-48 rounded-card object-cover md:h-72 md:w-72"
          />
        </div>

        {/* Author Details */}
        <div className="flex-1 flex flex-col">
          {/* Header: Name, Title, and Social Icons */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-stack">
            <div>
              <h1 className="text-h1 font-bold tracking-tight text-on-ink">
                {displayName(creator) || "Mark Boyd"}
              </h1>
              <p className="mt-inline text-body-sm font-medium text-brand">
                Contributing Writer · Platformable director
              </p>
            </div>

            {/* Share Widget Integration */}
            <div className="flex-shrink-0">
              <ShareWidget title={displayName(creator)} className="my-0" />
            </div>
          </div>

          {/* Bio Text */}
          <div className="mt-card text-body-sm text-on-ink-muted md:text-body">
            <p>
              Mark Boyd is a writer and API industry analyst, who contributes
              regularly to a number of key industry journals. He has chaired
              several API conferences and published a number of ebooks on the
              API lifecycle, best practices for API adoption, and API uptake in
              industry verticals. As founder of the API-focused startup,
              Platformable, he regularly conducts industry research, supports
              API providers to grow into platform businesses, and manages
              data-driven projects that draw on open data and proprietary
              sources. With a public health and urban planning background, Mark
              is especially interested in how APIs can help local governments
              transform into a city-as-a-platform model and how to leverage APIs
              to reduce unequal access to the resources needed for healthy
              living and community participation.
            </p>
          </div>
        </div>
      </div>
      <ArticleFeed section="blog" filterable={false} />
    </section>
  )
}

export default AuthorProfile
