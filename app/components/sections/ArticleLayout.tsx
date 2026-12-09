"use client"
import { useQuery } from "@tanstack/react-query"
import { resolveSrc } from "@/lib/asset"
import { useEffect } from "react"
import type { TocItem } from "@/lib/toc"
import { FALLBACK_IMAGE, formatDate, type Ad, type ArticleSummary, type Author, type Section as ContentSection } from "@/lib/content"
import { relatedQuery } from "@/lib/queries"
import { ArticleCard } from "../content/ArticleCard"
import { AdSlot } from "../content/MediaCards"
import { Section, SectionHeader } from "../layout/Section"
import NewsletterBanner from "../NewsletterBanner"
import ShareBar from "../Share"
import TableOfContents from "../TableOfContents"
import { Avatar, TagList, TextLink } from "../ui"

export type ArticleData = {
  section: ContentSection
  slug: string
  title: string
  html: string
  toc: TocItem[]
  categories: string[]
  author?: Author
  readTime: string
  /** ISO publication date (Strapi publishedAt). */
  publishedAt?: string
  imageUrl?: string
  imageAlt?: string
  ads?: Ad[]
}

/** Author name and role, then publication date and read time, under the article title. */
export function AuthorByline({
  author,
  readTime,
  publishedAt,
}: {
  author?: Author
  readTime: string
  publishedAt?: string
}) {
  const date = formatDate(publishedAt)
  const role = [author?.role, author?.company].filter(Boolean).join(" · ")
  return (
    <div className="flex items-center gap-stack">
      <Avatar src={author?.avatarUrl} name={author?.name ?? "FOST"} />
      <div className="flex flex-1 flex-wrap items-end justify-between gap-inline">
        <div>
          <p className="text-h4 font-semibold text-fg">{author?.name ?? "FOST Editorial"}</p>
          <p className="text-caption text-fg-subtle">{role || "Future of Software Technologies"}</p>
        </div>
        <p className="text-caption font-medium uppercase tracking-wide text-fg-subtle">
          {date && (
            <>
              <time dateTime={publishedAt}>{date}</time>
              <span aria-hidden="true"> · </span>
            </>
          )}
          {readTime}
        </p>
      </div>
    </div>
  )
}

type ArticleLayoutProps = {
  article: ArticleData
  /** Related articles; when omitted they are fetched (blog only). */
  related?: ArticleSummary[]
}

/** Shared layout for /blog/[slug] and /industry/[slug] (they were two diverging copies). */
export function ArticleLayout({ article, related }: ArticleLayoutProps) {
  const fetchRelated = related === undefined && article.section === "blog"
  const relatedQ = useQuery({
    ...relatedQuery(article.slug, article.categories[0]),
    enabled: fetchRelated,
  })
  const relatedItems = related ?? relatedQ.data ?? []

  // Jump to a #heading after hydration (headings get their ids on the server).
  useEffect(() => {
    if (!window.location.hash) return
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView()
  }, [article.html])

  const backHref = `/${article.section}`
  const backLabel = article.section === "industry" ? "Industry" : "Blog"

  return (
    <>
      <div id="top" className="container-page grid gap-block lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <article className="pt-block lg:pb-block">
          <TextLink href={backHref} tone="fg" className="mb-card text-body-sm">
            <span aria-hidden="true">←</span> Back to {backLabel}
          </TextLink>
          <header className="flex flex-col gap-card">
            <TagList tags={article.categories} tone={article.section === "industry" ? "industry" : "category"} />
            <h1 className="text-h1 font-bold tracking-tight text-fg md:text-display">{article.title}</h1>
            <AuthorByline author={article.author} readTime={article.readTime} publishedAt={article.publishedAt} />
          </header>

          <figure className="mt-block overflow-hidden rounded-card bg-surface-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveSrc(article.imageUrl || FALLBACK_IMAGE)}
              alt={article.imageAlt || ""}
              className="aspect-[16/9] w-full object-cover"
            />
          </figure>

          <div className="article mt-block" dangerouslySetInnerHTML={{ __html: article.html }} />

          <ShareBar title={article.title} />
        </article>

        {/* Desktop: a full-height dark column from under the header to the end of
            the article, square edges (as on the live site). The panel inside sticks
            under the header and scrolls on its own (independent of the article
            text), with the scrollbar hidden. Phone/tablet: a rounded card after
            the article. */}
        <aside className="mb-block rounded-card bg-ink text-on-ink lg:mb-0 lg:rounded-none">
          <div className="flex flex-col gap-grid p-card lg:sticky lg:top-18 lg:max-h-[calc(100dvh-4.5rem)] lg:overflow-y-auto lg:overscroll-contain lg:p-block no-scrollbar">
            {article.toc.length > 1 && (
              <div className="hidden lg:block">
                <TableOfContents items={article.toc} title={article.title} />
              </div>
            )}
            {(article.ads ?? []).map((ad) => (
              <AdSlot key={ad.id} ad={ad} tone="onDark" className="shrink-0" />
            ))}
          </div>
        </aside>
      </div>

      {relatedItems.length > 0 && (
        <Section tone="muted">
          <SectionHeader label="Related articles" icon="/related-icon.svg" />
          <div className="grid gap-grid md:grid-cols-2">
            {relatedItems.map((a) => (
              <ArticleCard key={a.id} article={a} orientation="horizontal" showMeta={false} />
            ))}
          </div>
        </Section>
      )}

      <NewsletterBanner />
    </>
  )
}

