export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://beat.joinfost.io"
).replace(/\/$/, "")

export const SITE_NAME = "FOST Media"
export const DEFAULT_TITLE = "FOSTBeat - Tracking the Future of Software"
export const DEFAULT_DESCRIPTION =
  "FOSTBeat is a clear signal for digital business decision-makers who need to hear from a trusted source on what is happening in the software industry and how to prepare for the future."
export const DEFAULT_OG_IMAGE = "/social.png"
export const LOGO_URL = "/logo_fost.png"

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString()
