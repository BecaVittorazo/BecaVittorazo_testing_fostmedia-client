/** Site navigation, used by Navbar and Footer so links never drift apart. */
export type NavLink = { label: string; href: string }

export const SPONSOR_DECK_URL =
  "https://datasetstorage.ams3.cdn.digitaloceanspaces.com/fost-media/FOST%20Sponsorship%202027.pdf"
export const EVENTS_URL = "https://joinfost.io/events/"

export const mainNav: NavLink[] = [
  { label: "Blog", href: "/blog" },
  { label: "Industries", href: "/industry" },
  { label: "Pulse", href: "/pulse" },
  { label: "Events", href: EVENTS_URL },
  { label: "Digital Swag", href: "https://digitalswag.joinfost.io" },
  { label: "APIMasters", href: "https://www.apimasters.io/" },
]

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "For readers",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Industry Trends", href: "/industry" },
      { label: "Pulse", href: "/pulse" },
      { label: "Digital Swag", href: "https://digitalswag.joinfost.io/" },
    ],
  },
  {
    title: "For partners",
    links: [
      { label: "Become a sponsor", href: SPONSOR_DECK_URL },
      { label: "Speak at FOST", href: "https://apidays.typeform.com/speak?typeform-source=joinfost.io" },
    ],
  },
  {
    title: "Legal & privacy",
    links: [
      { label: "Code of conduct", href: "/code-of-conduct" },
      { label: "Privacy policy", href: "/privacy-policy" },
    ],
  },
  {
    title: "FOST",
    links: [
      { label: "Join FOST", href: "https://joinfost.io" },
      { label: "Events", href: EVENTS_URL },
      { label: "Contact us", href: "mailto:contact@joinfost.io" },
    ],
  },
]
