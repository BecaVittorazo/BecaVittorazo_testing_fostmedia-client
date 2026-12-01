import { SITE_NAME, SITE_URL, LOGO_URL, absoluteUrl } from "./site"

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl(LOGO_URL),
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "FOSTBeat",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
}

type Author = { Name?: string; Lastname?: string } | null | undefined

interface ArticleJsonLdInput {
  title: string
  description?: string
  path: string
  image?: string
  datePublished?: string
  dateModified?: string
  author?: Author
  section?: string
  breadcrumb: { name: string; path: string }
}

export const authorName = (author: Author) =>
  [author?.Name, author?.Lastname].filter(Boolean).join(" ").trim()

export function articleJsonLd({
  title,
  description,
  path,
  image,
  datePublished,
  dateModified,
  author,
  section,
  breadcrumb,
}: ArticleJsonLdInput) {
  const url = absoluteUrl(path)
  const name = authorName(author)

  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: description || undefined,
      image: image ? [absoluteUrl(image)] : undefined,
      datePublished,
      dateModified: dateModified || datePublished,
      author: name
        ? { "@type": "Person", name }
        : { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      articleSection: section || undefined,
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumb.name,
          item: absoluteUrl(breadcrumb.path),
        },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ]
}
