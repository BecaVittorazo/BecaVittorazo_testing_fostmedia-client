import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { draftMode } from "next/headers"
import { getPostsBySlug } from "@/utils/getPosts"
import createShareMetadata from "@/lib/metadata"
import { addHeadingIds } from "@/lib/toc"
import { articleJsonLd, authorName } from "@/lib/structuredData"
import JsonLd from "@/app/components/JsonLd"
import BlogPosts from "./BlogPosts"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

async function loadPost(slug: string) {
  const { isEnabled: isDraftMode } = await draftMode()
  const status = isDraftMode ? "draft" : "published"
  const posts = await getPostsBySlug(slug, status)
  const post = Array.isArray(posts) ? posts[0] : null
  return { post, isDraftMode }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const { post, isDraftMode } = await loadPost(slug)

  if (!post) notFound()

  const author = authorName(post.authors)

  return createShareMetadata({
    title: post.Title,
    description: post.Excerpt || "",
    url: `/blog/${slug}`,
    image: post.Featured_Image?.url,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: author ? [author] : undefined,
    tags: post.categories?.map((c: { Title: string }) => c.Title),
    noIndex: isDraftMode,
  })
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const { post } = await loadPost(slug)

  if (!post) notFound()

  const { html, toc } = addHeadingIds(post.Content || "")

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.Title,
          description: post.Excerpt,
          path: `/blog/${slug}`,
          image: post.Featured_Image?.url,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: post.authors,
          section: post.categories?.[0]?.Title,
          breadcrumb: { name: "Blog", path: "/blog" },
        })}
      />
      <BlogPosts post={post} html={html} toc={toc} />
    </>
  )
}
