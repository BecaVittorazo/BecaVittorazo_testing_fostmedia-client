"use client"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { useState } from "react"
import categories from "@/utils/categories"
import { getCategories, type CategoryDescription } from "@/utils/getCategories"
import type { ArticleSummary, Section as ContentSection } from "@/lib/content"
import { asset, resolveSrc } from "@/lib/asset"
import { feedQuery } from "@/lib/queries"
import { ArticleCard, ArticleCardSkeleton } from "../content/ArticleCard"
import { Section, SectionHeader } from "../layout/Section"
import { Button, ButtonLink, cn } from "../ui"
import { QueryState } from "./QueryState"

/* ---------------- Category filter ---------------- */

type CategoryFilterProps = {
  options: readonly string[]
  value: string | null
  onChange: (value: string | null) => void
}

/** Single-select filter pills. "All" clears the filter. */
export function CategoryFilter({ options, value, onChange }: CategoryFilterProps) {
  const pill = (label: string, active: boolean, onClick: () => void) => (
    <li key={label}>
      <button
        type="button"
        aria-pressed={active}
        onClick={onClick}
        className={cn(
          "focus-ring rounded-full px-4 py-1.5 text-body-sm transition-colors",
          active
            ? "bg-brand text-on-brand"
            : "bg-surface-muted text-fg hover:bg-brand/15",
        )}
      >
        {label}
      </button>
    </li>
  )
  return (
    <div>
      <p id="category-filter-label" className="mb-stack text-overline font-semibold uppercase text-fg-muted">
        Explore categories
      </p>
      <ul aria-labelledby="category-filter-label" className="flex flex-wrap gap-inline">
        {pill("All", value === null, () => onChange(null))}
        {options.map((c) => pill(c, value === c, () => onChange(c)))}
      </ul>
    </div>
  )
}

/* ---------------- Category intro (description + sponsors) ---------------- */

/**
 * Description and sponsors of a category, from the CMS. Same layout as the live
 * site: title, heading and description across the page, then up to three cards
 * underneath. The first sponsor slot is the "In-person at FOST" event partner
 * (dark-to-orange card), the second the section sponsor (white card).
 */
export function CategoryIntro({ category }: { category: CategoryDescription }) {
  const [event, sponsor] = (category.Ads ?? []).filter((a) => a?.LinkURL && a?.Image?.url)
  return (
    <div>
      <h2 className="text-h1 font-bold uppercase text-brand">{category.Title}</h2>
      {category.Heading && <p className="mt-stack text-h4 font-bold text-fg">{category.Heading}</p>}
      {category.Description && <p className="mt-stack text-body-lg text-fg">{category.Description}</p>}
      {(event || sponsor) && (
        <div className="mt-block grid gap-grid md:grid-cols-2">
          {event && (
            <PartnerCard
              tone="event"
              label="In-person at FOST"
              logo={event.Image.url}
              logoAlt={event.Title}
              href={event.LinkURL}
              cta="Explore all events"
            />
          )}
          {sponsor && (
            <PartnerCard
              tone="sponsor"
              label="Section sponsored by"
              logo={sponsor.Image.url}
              logoAlt={sponsor.Title}
              href={sponsor.LinkURL}
              cta={`Visit ${sponsor.Title}`}
            />
          )}
        </div>
      )}
    </div>
  )
}

type PartnerCardProps = {
  tone: "event" | "sponsor"
  label: string
  logo: string
  logoAlt: string
  href: string
  cta: string
}

/** Event partner or section sponsor card in a category intro. */
export function PartnerCard({ tone, label, logo, logoAlt, href, cta }: PartnerCardProps) {
  const isEvent = tone === "event"
  return (
    <div
      className={cn(
        // Same anatomy for both cards: label on top, then logo + button on one
        // row (as on the live site). The row is a container query: if the card
        // itself is narrower than 24rem, logo and button stack instead of wrapping.
        "@container flex flex-col justify-center gap-card rounded-card p-card shadow-card",
        isEvent
          ? "bg-[linear-gradient(54deg,var(--color-ink)_60%,var(--color-brand)_100%)] dark:bg-[linear-gradient(54deg,var(--color-ink-raised)_60%,var(--color-brand)_100%)]"
          : "bg-white", // stays white in dark mode: sponsor logos are made for white
      )}
    >
      <p
        className={cn(
          "flex items-center gap-inline text-body-sm font-medium uppercase",
          isEvent ? "text-white" : "text-brand-on-light",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {isEvent && <img src={asset("/community-icon.svg")} alt="" className="h-5 w-auto" />}
        {label}
      </p>
      <div className="flex flex-col items-start gap-card @sm:flex-row @sm:items-center @sm:justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={resolveSrc(logo)} alt={logoAlt} className="h-12 w-auto max-w-full object-contain object-left @sm:max-w-1/2" />
        <ButtonLink href={href} size="sm" className="shrink-0 uppercase">
          {cta} →
        </ButtonLink>
      </div>
    </div>
  )
}

/* ---------------- Article grid ---------------- */

export function ArticleGrid({ articles }: { articles: ArticleSummary[] }) {
  return (
    <div className="grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  )
}

const gridSkeleton = (
  <div className="grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: 6 }, (_, i) => (
      <ArticleCardSkeleton key={i} />
    ))}
  </div>
)

/* ---------------- Feed (blog, industry, creator pages) ---------------- */

type ArticleFeedProps = {
  section: ContentSection
  limit?: number
  /** Show the category pills (blog only). */
  filterable?: boolean
}

export function ArticleFeed({ section, limit = 9, filterable = section === "blog" }: ArticleFeedProps) {
  const [category, setCategory] = useState<string | null>(null)
  const feed = useInfiniteQuery(feedQuery(section, limit, category))
  const intro = useQuery({
    queryKey: ["category", category],
    queryFn: async () => (await getCategories(category as string))[0] ?? null,
    enabled: filterable && !!category,
  })
  const articles = feed.data?.pages.flatMap((p) => p.items)
  const total = feed.data?.pages[0]?.total
  const hasIntro = !!(
    intro.data &&
    (intro.data.Heading || intro.data.Description || intro.data.Ads?.some((a) => a?.LinkURL))
  )

  return (
    <>
      {filterable && (
        <Section tone="surface" spacing="sm">
          <CategoryFilter options={categories} value={category} onChange={setCategory} />
          {/* Immediate feedback right where the reader clicked. */}
          <div aria-live="polite" className="mt-stack flex min-h-9 flex-wrap items-center gap-stack border-t border-border pt-stack">
            {category ? (
              <>
                <p className="text-body-sm text-fg-muted">
                  {feed.isPending ? (
                    "Loading articles…"
                  ) : (
                    <>
                      <strong className="font-semibold text-fg">
                        {total ?? 0} {total === 1 ? "article" : "articles"}
                      </strong>{" "}
                      in {category}
                    </>
                  )}
                </p>
              </>
            ) : (
              <p className="text-body-sm text-fg-muted">
                {total !== undefined ? `${total} articles` : "Loading articles…"} · pick a category to filter
              </p>
            )}
          </div>
        </Section>
      )}

      {filterable && category && hasIntro && intro.data && (
        <Section tone="canvas" spacing="md" aria-label={`About ${category}`}>
          <CategoryIntro category={intro.data} />
        </Section>
      )}

      <Section tone="canvas">
        <SectionHeader
          label={section === "industry" ? "Industry Trends" : "Latest Articles"}
          icon={section === "industry" ? "/industry-trends-icon.svg" : "/latest-articles-icon.svg"}
        />
        <QueryState
          data={articles}
          isPending={feed.isPending}
          isError={feed.isError}
          loading={gridSkeleton}
          emptyTitle={category ? `No articles in ${category} yet` : "No articles yet"}
        >
          {(items) => <ArticleGrid articles={items} />}
        </QueryState>

        {feed.hasNextPage && (
          <div className="mt-block flex justify-center">
            <Button
              variant="outline"
              onClick={() => feed.fetchNextPage()}
              disabled={feed.isFetchingNextPage}
            >
              {feed.isFetchingNextPage ? "Loading…" : "Load more articles"}
            </Button>
          </div>
        )}
      </Section>
    </>
  )
}
