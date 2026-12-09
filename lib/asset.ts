/**
 * Path to a file in /public. In the Next.js app this is the path itself;
 * in the Storybook preview build NEXT_PUBLIC_ASSET_PREFIX is "." so assets
 * resolve relative to wherever the static build is hosted.
 */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_ASSET_PREFIX ?? ""}${path}`

/** asset() for site-relative paths ("/x.png"); leaves full and relative URLs alone. */
export const resolveSrc = (src: string) => (src.startsWith("/") && !src.startsWith("//") ? asset(src) : src)
