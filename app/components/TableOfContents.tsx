"use client"
import { useEffect, useState } from "react"
import type { TocItem } from "@/lib/toc"
import { SectionLabel, cn } from "./ui"

/** "Explore this article" sidebar navigation with scroll-spy. */
export default function TableOfContents({ items, title }: { items: TocItem[]; title: string }) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActiveId(visible[0].target.id)
      },
      { rootMargin: "-96px 0px -70% 0px" },
    )
    headings.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [items])

  const go = (e: React.MouseEvent, id: string | null) => {
    e.preventDefault()
    if (id) {
      document.getElementById(id)?.scrollIntoView({ block: "start" })
      history.replaceState(null, "", `#${id}`)
    } else {
      window.scrollTo({ top: 0 })
    }
    setActiveId(id)
  }

  const link = (active: boolean) =>
    cn(
      "focus-ring block border-l-2 py-1.5 pl-stack text-body-sm transition-colors",
      active
        ? "border-white font-medium text-on-ink"
        : "border-transparent text-on-ink-muted hover:text-on-ink",
    )

  return (
    <nav aria-label="Table of contents">
      <SectionLabel label="Explore this article" icon="/explore-article-icon.svg" tone="brand" className="mb-stack" />
      <ul>
        <li>
          <a href="#top" className={link(activeId === null)} onClick={(e) => go(e, null)}>
            {title}
          </a>
        </li>
        {items.map((item) => (
          <li key={item.id} style={{ paddingLeft: (item.level - 2) * 12 }}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={link(activeId === item.id)}
              onClick={(e) => go(e, item.id)}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
