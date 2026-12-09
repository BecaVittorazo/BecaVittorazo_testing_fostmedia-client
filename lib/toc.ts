// lib/toc.ts — server-side: adds ids to h2/h3 and builds the table of contents
import * as cheerio from "cheerio"
import GithubSlugger from "github-slugger"

export type TocItem = { id: string; text: string; level: number }

export function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  if (!html) return { html: "", toc: [] }

  const $ = cheerio.load(html, null, false)
  const slugger = new GithubSlugger()
  const toc: TocItem[] = []

  // Use h2/h3 when present; some CMS articles only use h4 for their sections.
  const selector = $("h2, h3").length ? "h2, h3" : "h4"
  const topLevel = selector === "h4" ? 4 : 2

  $(selector).each((_, el) => {
    const $el = $(el)
    const text = $el.text().trim()
    if (!text) return
    const id = $el.attr("id") || slugger.slug(text)
    $el.attr("id", id)
    const tagLevel = Number(el.tagName.slice(1))
    // TableOfContents indents by (level - 2), so normalise the top level to 2.
    toc.push({ id, text, level: tagLevel - topLevel + 2 })
  })

  // Drop blank paragraphs at the very start (CMS editors often leave one),
  // so the gap under the hero image is always the `block` spacing.
  let first = $.root().children().first()
  while (first.is("p") && first.text().replace(/ /g, "").trim() === "" && !first.find("img, iframe, video").length) {
    const next = first.next()
    first.remove()
    first = next
  }

  // Mark the first non-empty paragraph as the lead (styled by `.article .lead`).
  $("p")
    .filter((_, el) => $(el).text().trim() !== "")
    .first()
    .addClass("lead")

  return { html: $.html(), toc }
}
