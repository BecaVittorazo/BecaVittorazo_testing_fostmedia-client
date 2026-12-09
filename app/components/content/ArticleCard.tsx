import Link from "next/link"
import { resolveSrc } from "@/lib/asset"
import { cn, TagList, Skeleton } from "../ui"
import { FALLBACK_IMAGE, formatDate, truncate, type ArticleSummary } from "@/lib/content"
import { isExternal } from "../ui/Button"

type ArticleCardProps = {
  article: ArticleSummary
  /** vertical: image on top (grids); horizontal: image left from md up (lists). */
  orientation?: "vertical" | "horizontal"
  /** Show author and read time under the excerpt. */
  showMeta?: boolean
  /** Heading level of the title, to keep the page outline correct. */
  headingLevel?: "h2" | "h3" | "h4"
  className?: string
}

/**
 * The one article card. Replaces the four copies that lived in TheBigStories,
 * LatestArticles, LatestArticlesX, IndustryTrends and ResourcesCard.
 * The whole card is one link (no nested or duplicate tab stops).
 */
export function ArticleCard({
  article,
  orientation = "vertical",
  showMeta = true,
  headingLevel: Heading = "h3",
  className,
}: ArticleCardProps) {
  const external = isExternal(article.href)
  const horizontal = orientation === "horizontal"
  // Meta line: author · date · read time (each only when known).
  const date = formatDate(article.publishedAt)
  const meta = [article.author?.name, date && <time dateTime={article.publishedAt}>{date}</time>, article.readTime].filter(
    Boolean,
  )
  return (
    <article
      className={cn(
        "card-focus group relative flex overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-200 hover:shadow-card-hover",
        horizontal ? "flex-col md:flex-row" : "flex-col",
        className,
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-surface-muted",
          horizontal ? "aspect-[16/9] md:aspect-[4/3] md:w-[38%]" : "aspect-[16/9]",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolveSrc(article.imageUrl || FALLBACK_IMAGE)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col gap-stack p-card">
        {/* Rule: cards show one category (the main one); the article page shows all. */}
        <TagList tags={article.categories} max={1} />
        <Heading className={cn("text-h3 font-bold tracking-tight text-fg", horizontal ? "line-clamp-3 md:line-clamp-2" : "line-clamp-3")}>
          <Link
            href={article.href}
            className="rounded-sm outline-none transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-brand focus-visible:text-brand"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {article.title}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
          </Link>
        </Heading>
        {article.excerpt && (
          <p className="text-body-sm text-fg-muted line-clamp-3">
            {truncate(article.excerpt, 220)}
          </p>
        )}
        {showMeta && meta.length > 0 && (
          <p className="mt-auto pt-inline text-caption font-medium text-fg-subtle">
            {meta.map((m, i) => (
              <span key={i}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {m}
              </span>
            ))}
          </p>
        )}
      </div>
    </article>
  )
}

/** Placeholder with the same footprint as ArticleCard, shown while loading. */
export function ArticleCardSkeleton({
  orientation = "vertical",
}: {
  orientation?: "vertical" | "horizontal"
}) {
  const horizontal = orientation === "horizontal"
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex overflow-hidden rounded-card bg-surface shadow-card",
        horizontal ? "flex-col md:flex-row" : "flex-col",
      )}
    >
      <Skeleton
        className={cn(
          "rounded-none",
          horizontal ? "aspect-[16/9] md:aspect-[4/3] md:w-[38%]" : "aspect-[16/9]",
        )}
      />
      <div className="flex flex-1 flex-col gap-stack p-card">
        <Skeleton className="h-5 w-28 rounded-full" />
        <Skeleton className="h-6 w-11/12" />
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  )
}
