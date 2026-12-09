/**
 * Content model shared by every content component.
 * CMS (Strapi) responses are mapped here once, so components never deal with
 * `Title` vs `title`, nested image formats or missing fields.
 */
import calculateReadTime from "@/utils/calculateReadTime"

export type Section = "blog" | "industry"

export type Author = {
  name: string
  role?: string
  company?: string
  avatarUrl?: string
}

export type ArticleSummary = {
  id: string
  title: string
  href: string
  excerpt: string
  imageUrl?: string
  imageAlt?: string
  categories: string[]
  author?: Author
  readTime?: string
  publishedAt?: string
}

export type Video = { id: string; title: string; url: string; thumbnailUrl?: string }

export type EventItem = {
  id: string
  /** e.g. "FOST Munich" */
  title: string
  /** ISO date (YYYY-MM-DD) when known */
  date?: string
  /** e.g. "1 Jun" */
  dayMonth: string
  year: string
  isPast: boolean
  url: string
  imageUrl?: string
}

export type Ad = { id: string; title: string; href: string; imageUrl: string }

/* eslint-disable @typescript-eslint/no-explicit-any -- raw CMS records are untyped */
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "")

export function toAuthor(raw: any): Author | undefined {
  if (!raw) return undefined
  const name = [str(raw.Name), str(raw.Lastname)].filter(Boolean).join(" ")
  if (!name) return undefined
  return {
    name,
    role: str(raw.Role) || undefined,
    company: str(raw.Company) || undefined,
    avatarUrl: str(raw.Avatar?.url) || undefined,
  }
}

export function toArticleSummary(raw: any, section: Section = "blog"): ArticleSummary {
  const slug = str(raw?.Slug)
  return {
    id: String(raw?.documentId ?? raw?.id ?? slug),
    title: str(raw?.Title) || str(raw?.title) || "Untitled",
    href: `/${section}/${slug}`,
    excerpt: str(raw?.Excerpt),
    imageUrl: str(raw?.Featured_Image?.url) || undefined,
    imageAlt: str(raw?.Featured_Image?.alternativeText) || undefined,
    categories: Array.isArray(raw?.categories)
      ? raw.categories.map((c: any) => str(c?.Title)).filter(Boolean)
      : [],
    author: toAuthor(raw?.authors),
    readTime: raw?.Content ? calculateReadTime(raw.Content) : raw?.readTime,
    publishedAt: str(raw?.publishedAt) || undefined,
  }
}

const youTubeId = (url: string) =>
  url.match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]{11})/)?.[1]

export function toVideo(raw: any): Video {
  const url = str(raw?.Video_url)
  const id = youTubeId(url)
  return {
    id: String(raw?.documentId ?? raw?.id ?? url),
    title: str(raw?.Title),
    url,
    thumbnailUrl:
      str(raw?.thumbnailUrl) ||
      (id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : undefined),
  }
}

export function toEvent(raw: any, today = new Date().toISOString().slice(0, 10)): EventItem {
  const title = str(raw?.Title)
  const date = /^\d{4}-\d{2}-\d{2}/.test(str(raw?.Date)) ? str(raw?.Date).slice(0, 10) : undefined
  const d = date ? new Date(`${date}T12:00:00Z`) : undefined
  return {
    id: String(raw?.documentId ?? raw?.id),
    title,
    date,
    dayMonth: d
      ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })
      : [str(raw?.Date), str(raw?.dateMonths)].filter(Boolean).join(" "),
    year: d ? String(d.getUTCFullYear()) : "",
    isPast: !!date && date < today,
    url: str(raw?.Event_url),
    imageUrl:
      str(raw?.Background_image?.formats?.medium?.url) ||
      str(raw?.Background_image?.url) ||
      undefined,
  }
}

export function toAd(raw: any): Ad | null {
  const imageUrl = str(raw?.Image?.url)
  if (!imageUrl) return null
  return {
    id: String(raw?.documentId ?? raw?.id),
    title: str(raw?.Title) || "Sponsored",
    href: str(raw?.Ad_url) || str(raw?.LinkURL) || "#",
    imageUrl,
  }
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Cut text at a word boundary, adding an ellipsis only when something was cut. */
export function truncate(text: string, max = 160) {
  if (text.length <= max) return text
  return text.slice(0, text.lastIndexOf(" ", max) || max).trimEnd() + "…"
}

/** Small image shown when an article has no featured image (11 KB, vs 1.5 MB before). */
export const FALLBACK_IMAGE = "/fostbeat.png"

/** "26 Nov 2026" from an ISO date/time; empty string when missing or invalid. */
export function formatDate(iso?: string): string {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
}
