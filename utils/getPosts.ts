import { cache } from "react"

type Ad = {
  documentId: string
  Priority?: number | null
  Start_date?: string | null
  End_date?: string | null
  [key: string]: unknown
}

const getHomepageAds = async (): Promise<Ad[]> => {
  const params = new URLSearchParams({
    "filters[Display_mode][$eq]": "Homepage",
    "filters[Is_active][$eq]": "true",
    "populate[Image]": "true",
    "pagination[pageSize]": "100",
    status: "published",
  })
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/ads?${params.toString()}`,
  )
  if (!response.ok) return []
  const json = await response.json().catch(() => null)
  const today = new Date().toISOString().slice(0, 10)
  return ((json?.data ?? []) as Ad[])
    .filter((ad) => {
      if (ad.Start_date && ad.Start_date > today) return false
      if (ad.End_date && ad.End_date < today) return false
      return true
    })
    .sort((a, b) => (b.Priority ?? 0) - (a.Priority ?? 0))
}

const getFeaturedPosts = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/posts?filters[Is_Featured]=true&sort=publishedAt:desc&pagination[pageSize]=3&pagination[page]=1&populate=*`,
  )
  const posts = await response.json()

  return { posts: posts?.data, meta: posts?.meta }
}

const getPosts = async (
  page: string,
  limit?: number,
  pageNumber = 1,
  categories: string[] = [],
  excludeFeatured = false,
) => {
  const isPaginated = page === "home" || page === "blog"

  const params = new URLSearchParams()
  params.append("sort", "publishedAt:desc")
  if (excludeFeatured) {
    params.append("filters[Is_Featured][$ne]", "true")
  }

  if (isPaginated) {
    params.append("pagination[pageSize]", String(limit ?? 5))
    params.append("pagination[page]", String(pageNumber))
  }

  categories.forEach((title, i) => {
    params.append(`filters[categories][Title][$in][${i}]`, title)
  })

  params.append("populate", "*")

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/posts?${params.toString()}`,
  )
  const posts = await response.json()

  return { posts: posts?.data, meta: posts?.meta }
}

const getIndustries = async (
  limit?: number,
  pageNumber = 1,
  categories: string[] = [],
) => {
  const params = new URLSearchParams()
  params.append("sort", "publishedAt:desc")
  params.append("pagination[pageSize]", String(limit ?? 5))
  params.append("pagination[page]", String(pageNumber))

  categories.forEach((title, i) => {
    params.append(`filters[categories][Title][$in][${i}]`, title)
  })

  params.append("populate", "*")

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/industries?${params.toString()}`,
  )
  const posts = await response.json()
  return { posts: posts?.data, meta: posts?.meta }
}

const getIndustryPosts = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/industries?populate=*`,
  )
  const posts = await response.json()
  return posts?.data
}

// Wrapped in React `cache` so generateMetadata and the page share one request.
const getPostsBySlug = cache(async (
  slug: string,
  status: "draft" | "published" = "published",
) => {
  const params = new URLSearchParams({
    "filters[Slug][$eq]": slug,
    "populate[Featured_Image]": "true",
    "populate[categories]": "true",
    "populate[authors][populate]": "Avatar",
    "populate[Ads][populate][Image]": "true",
    "populate[Bottom_ad][populate][Image]": "true",
    status,
  })
  const adsParams = new URLSearchParams({
    "filters[Display_mode][$eq]": "All posts",
    "filters[Is_active][$eq]": "true",
    "populate[Image]": "true",
    "pagination[pageSize]": "100",
    status: "published",
  })

  const [postsResponse, adsResponse] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?${params.toString()}`, {
      cache: "no-store",
    }),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/ads?${adsParams.toString()}`, {
      cache: "no-store",
    }).catch(() => null),
  ])

  const posts = await postsResponse.json()
  const data = posts?.data
  const post = Array.isArray(data) ? data[0] : null
  if (!post) return data

  const globalAds: Ad[] = adsResponse?.ok
    ? ((await adsResponse.json().catch(() => null))?.data ?? [])
    : []

  const today = new Date().toISOString().slice(0, 10)
  const seen = new Set<string>()
  post.Ads = [...(post.Ads ?? []), ...globalAds]
    .filter((ad: Ad) => {
      if (!ad?.documentId || seen.has(ad.documentId)) return false
      seen.add(ad.documentId)
      if (ad.Start_date && ad.Start_date > today) return false
      if (ad.End_date && ad.End_date < today) return false
      return true
    })
    .sort((a: Ad, b: Ad) => (b.Priority ?? 0) - (a.Priority ?? 0))

  return data
})

const getIndustryBySlug = cache(async (slug: string) => {
  const params = new URLSearchParams({
    "filters[Slug][$eq]": slug,
    "populate[Featured_Image]": "true",
    "populate[categories]": "true",
    "populate[authors][populate]": "Avatar",
  })
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/industries?${params.toString()}`,
    {
      cache: "no-store",
    },
  )
  const posts = await response.json()

  return posts?.data
})

type SlugEntry = { Slug: string; updatedAt?: string; publishedAt?: string }

// Every published slug in a collection, for the sitemap. Pages through the API
// 100 entries at a time.
const getAllSlugs = async (
  collection: "posts" | "industries",
): Promise<SlugEntry[]> => {
  const entries: SlugEntry[] = []
  let page = 1
  let pageCount = 1

  do {
    const params = new URLSearchParams({
      "fields[0]": "Slug",
      "fields[1]": "updatedAt",
      "fields[2]": "publishedAt",
      "pagination[pageSize]": "100",
      "pagination[page]": String(page),
      sort: "publishedAt:desc",
    })
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/${collection}?${params.toString()}`,
      { next: { revalidate: 3600 } },
    )
    if (!response.ok) break
    const json = await response.json().catch(() => null)
    entries.push(...((json?.data ?? []) as SlugEntry[]))
    pageCount = json?.meta?.pagination?.pageCount ?? 1
    page++
  } while (page <= pageCount)

  return entries.filter((e) => e?.Slug)
}

const getVideos = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/videos?sort=publishedAt:desc`,
  )
  const posts = await response.json()

  return posts?.data
}

const getEvents = async () => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events?sort=publishedAt:desc&populate=*`,
  )
  const posts = await response.json()

  return posts?.data
}

/**
 * Articles related to `slug`: same category first, never the article itself.
 * (The old query string contained pasted JavaScript and always returned the
 * two newest posts.)
 */
const getRelatedPosts = async (slug: string, category?: string) => {
  const params = new URLSearchParams()
  params.append("sort", "publishedAt:desc")
  params.append("filters[Slug][$ne]", slug)
  if (category) params.append("filters[categories][Title][$eq]", category)
  params.append("pagination[pageSize]", "2")
  params.append("pagination[page]", "1")
  params.append("populate", "*")

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/posts?${params.toString()}`,
  )
  const posts = await response.json()

  return { posts: posts?.data, meta: posts?.meta }
}

export {
  getAllSlugs,
  getHomepageAds,
  getPostsBySlug,
  getVideos,
  getEvents,
  getIndustryPosts,
  getIndustries,
  getPosts,
  getIndustryBySlug,
  getFeaturedPosts,
  getRelatedPosts,
}

export default getPosts
