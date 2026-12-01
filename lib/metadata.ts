import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "./site"

interface ShareMetadataProps {
  title: string
  description?: string
  image?: string
  /** Path of the page (e.g. `/blog/my-post`). Used for og:url and the canonical link. */
  url?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  tags?: string[]
  /** Keep the page out of search results (drafts, previews). */
  noIndex?: boolean
}

export default function ShareMetadata({
  title,
  description = "",
  image = DEFAULT_OG_IMAGE,
  url = "/",
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  noIndex = false,
}: ShareMetadataProps): Metadata {
  const fullUrl = absoluteUrl(url)
  const fullImageUrl = absoluteUrl(image || DEFAULT_OG_IMAGE)

  return {
    title,
    description,
    alternates: { canonical: fullUrl },
    ...(noIndex && { robots: { index: false, follow: false } }),

    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 627,
          alt: title,
        },
      ],
      ...(type === "article"
        ? { type: "article", publishedTime, modifiedTime, authors, tags }
        : { type: "website" }),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
  }
}
