import type { ArticleSummary } from "@/lib/content"
import { ArticleCard } from "./content/ArticleCard"
import { Section, SectionHeader } from "./layout/Section"

/** Downloadable reports. Static for now; candidate to move into the CMS. */
export const RESOURCES: ArticleSummary[] = [
  {
    id: "api-economy-2026",
    title: "API Economy in the Age of AI 2026",
    excerpt: "State of the Market Report",
    imageUrl: "/resources/resource1.png",
    categories: ["Report"],
    href: "https://apidays.global/report-download/api-state-of-the-market-2026",
  },
  {
    id: "ai-enabled-api-lifecycle-2026",
    title: "The AI-enabled API lifecycle 2026",
    excerpt: "Humans steer · Rules run · AI assists",
    imageUrl: "/resources/resource2.png",
    categories: ["White paper"],
    href: "https://apidays.global/report-download/the-ai-enabled-api-lifecycle-2026",
  },
  {
    id: "api-intelligence-2025",
    title: "Harnessing API Intelligence 2025",
    excerpt: "From observability to governance to cultivate a new mindset",
    imageUrl: "/resources/resource3.png",
    categories: ["Best practices report"],
    href: "https://apidays.global/report-download/harnessing-api-intelligence-2025",
  },
  {
    id: "api-security-2025",
    title: "The 4 Pillars of API Security 2025",
    excerpt: "Implementing a strategy for API security",
    imageUrl: "/resources/resource4.png",
    categories: ["Best practices report"],
    href: "https://apidays.global/report-download/the-4-pillars-of-api-security-implementing-a-strategy-for-api-security-in-2025",
  },
]

export default function Resources({ items = RESOURCES }: { items?: ArticleSummary[] }) {
  return (
    <Section tone="canvas">
      <SectionHeader label="Resources" icon="/resources-icon.svg" />
      <div className="grid gap-grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map((r) => (
          <ArticleCard key={r.id} article={r} showMeta={false} />
        ))}
      </div>
    </Section>
  )
}
