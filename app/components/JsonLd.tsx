type JsonLdData = Record<string, unknown> | Record<string, unknown>[]

// Renders schema.org structured data. `<` is escaped so CMS content can't
// break out of the script tag (see Next.js JSON-LD guide).
export default function JsonLd({ data }: { data: JsonLdData }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
