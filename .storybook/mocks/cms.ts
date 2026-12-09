/**
 * Mock FOSTBeat CMS for Storybook: answers the app's real fetch() calls
 * (utils/getPosts.ts, getCategories.ts, /api/subscribe) from the snapshot in
 * fixtures/cms.json, so data-driven sections, filters and "Load more" work.
 */
import cms from "../fixtures/cms.json"

export const API = "https://cms.preview/api"
export const fixtures = cms

type Post = (typeof cms.posts)[number]

const json = (body: unknown, status = 200, delay = 250) =>
  new Promise<Response>((resolve) =>
    setTimeout(
      () =>
        resolve(
          new Response(JSON.stringify(body), {
            status,
            headers: { "Content-Type": "application/json" },
          }),
        ),
      delay,
    ),
  )

function page<T>(items: T[], params: URLSearchParams) {
  const size = Number(params.get("pagination[pageSize]") ?? items.length) || items.length
  const p = Number(params.get("pagination[page]") ?? 1)
  return {
    data: items.slice((p - 1) * size, p * size),
    meta: {
      pagination: {
        page: p,
        pageSize: size,
        pageCount: Math.max(1, Math.ceil(items.length / size)),
        total: items.length,
      },
    },
  }
}

function categoriesFilter(params: URLSearchParams) {
  const cats: string[] = []
  params.forEach((v, k) => {
    if (k.startsWith("filters[categories][Title]")) cats.push(v)
  })
  return (p: Post) => !cats.length || p.categories.some((c) => cats.includes(c.Title))
}

/** Behaviour switches for stories (e.g. show the error state). */
export const mockState = { fail: false, empty: false }

export async function handleCms(url: URL): Promise<Response> {
  if (mockState.fail) return json({ error: "Mock failure" }, 500, 400)
  const path = url.pathname.replace(/^\/api/, "")
  const q = url.searchParams
  const empty = mockState.empty

  if (path === "/posts") {
    const slug = q.get("filters[Slug][$eq]")
    if (slug) {
      const full = cms.articles.find((a) => a.Slug === slug)
      const base = cms.posts.find((p) => p.Slug === slug)
      return json({ data: full ? [full] : base ? [{ ...base, Content: `<p>${base.Excerpt}</p>` }] : [] })
    }
    let items = empty ? [] : cms.posts.filter(categoriesFilter(q))
    if (q.get("filters[Is_Featured]") === "true") items = items.filter((p) => p.Is_Featured)
    if (q.get("filters[Is_Featured][$ne]") === "true") items = items.filter((p) => !p.Is_Featured)
    const not = q.get("filters[Slug][$ne]")
    if (not) items = items.filter((p) => p.Slug !== not)
    const cat = q.get("filters[categories][Title][$eq]")
    if (cat) items = items.filter((p) => p.categories.some((c) => c.Title === cat))
    return json(page(items, q))
  }
  if (path === "/industries") return json(page(empty ? [] : cms.industries, q))
  if (path === "/videos") return json({ data: empty ? [] : cms.videos })
  if (path === "/events") return json({ data: empty ? [] : cms.events })
  if (path === "/ads") {
    const mode = q.get("filters[Display_mode][$eq]")
    return json({ data: mode === "Homepage" ? cms.homeAds : cms.postAds })
  }
  if (path === "/categories") {
    const title = q.get("filters[Title][$eq]")
    return json({ data: cms.categories.filter((c) => !title || c.Title === title) })
  }
  return json({ data: [] }, 404)
}

let installed = false
export function installCmsMock() {
  if (installed || typeof window === "undefined") return
  installed = true
  const real = window.fetch.bind(window)
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url
    if (raw.startsWith(API)) return handleCms(new URL(raw))
    if (raw.endsWith("/api/subscribe")) {
      const email = JSON.parse(String(init?.body ?? "{}"))?.email ?? ""
      return email.includes("@")
        ? json({ ok: true, alreadySubscribed: false }, 200, 600)
        : json({ error: "Please enter a valid email address." }, 400, 400)
    }
    return real(input, init)
  }
}
