import type { Metadata } from "next"
import LayoutShell from "./components/LayoutShell"
import Providers from "./providers"
import Script from "next/script"
import "./globals.css"
import JsonLd from "./components/JsonLd"
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
} from "@/lib/site"
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData"

// Site-wide fallback metadata. Any route without its own `generateMetadata`/
// `metadata` export inherits this, so every shared page always shows a
// social media card (Open Graph + Twitter Card) instead of none.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 627,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Apply saved (or OS) theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col ">
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Providers>
          <LayoutShell>{children}</LayoutShell>
        </Providers>
        <Script
          src="https://analytics.platformable.com/track.js"
          data-site-id="fost-media-8ca21c6b"
          strategy="afterInteractive"
        />
        {/* Matomo */}
        <Script id="matomo">
          {`
            var _paq = window._paq = window._paq || [];
            /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
            _paq.push(['trackPageView']);
            _paq.push(['enableLinkTracking']);
            (function() {
              var u="https://joinfost.matomo.cloud/";
              _paq.push(['setTrackerUrl', u+'matomo.php']);
              _paq.push(['setSiteId', '1']);
              var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
              g.async=true; g.src='https://cdn.matomo.cloud/joinfost.matomo.cloud/matomo.js'; s.parentNode.insertBefore(g,s);
            })();
  `}
        </Script>
      </body>
    </html>
  )
}
