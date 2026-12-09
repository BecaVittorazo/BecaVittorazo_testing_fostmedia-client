# Design system changelog

Everything changed in the `design-system/foundations` branch compared with the live
site (`main` at `fda0925`). Read this with `DESIGN.md` (the rules) and Storybook
(`npm run storybook`, the visual reference).

**How to apply it:** merge the branch as one PR (preferred), or apply the sections
below in order: 1 → 3 lay the foundation; 4 and 5 list the fixes to check. Each item says what changed, where, and why.

---

## 1. Foundations (tokens)

New file `app/styles/tokens.css`, imported by `app/globals.css`.

| Group | Tokens | Notes |
| --- | --- | --- |
| Theme colours (switch with `data-theme`) | `canvas`, `canvas-muted`, `surface`, `surface-muted`, `fg`, `fg-muted`, `fg-subtle`, `border`, `label`, `on-label` | Replace hard-coded light/dark hex pairs |
| Brand colours (fixed) | `brand` #FC6200, `brand-hover` #FF7A29, `on-brand`, `ink` #111525, `ink-deep`, `ink-raised`, `ink-border`, `on-ink`, `on-ink-muted`, `accent-industry`, `accent-pulse`, `tag` #FFB869, `on-tag`, success, danger | One orange. Removed: #FF5900, #FE8540, #F65B06, #F56515, #FF6B26, #FF863F, red #DD312A  |
| Type scale (size + line height + tracking) | `display`, `h1`–`h4`, `body-lg`, `body`, `body-sm`, `caption`, `overline` | Titles 1.1–1.3, interface 1.4–1.5, reading 1.6+ |
| Spacing | `inline` 8, `stack` 12, `card` 24, `grid` 24, `block` 32, `section-sm` 32, `section` 48 | Used as `p-card`, `gap-grid`, `py-section` … |
| Radius | `control` 8px, `card` 16px, `panel` 24px | |
| Shadow | `card`, `card-hover`, `brand`, `panel` | |
| Layout | `container-page` (max 1280px + gutters at every width) | Replaces mixed `max-w-*` / `px-*` page wrappers |
| Gradient | `bg-welcome-gradient` (ink → brand); Pulse only: `bg-pulse-gradient` (#BE8EFF → #624CD8) | No orange gradients left |
| Pulse | `accent-pulse` #A18EFF, `pulse-from` #BE8EFF, `pulse-to` #624CD8, `pulse-canvas` #F3F0FF (light mode background) | Purple is Pulse's main colour, only on Pulse |

## 2. Rules (now in `DESIGN.md`)

- Tokens only: no raw hex, pixel sizes, radii or shadows in components.
- One orange (`brand`); `brand-hover` only on hover; `tag` only for category tags.
- Section labels and social icons follow the theme: ink on light pages, white on dark.
- Spacing only through tokens; page skeleton: 32px under navbar, 32px title → content,
  48/64px sections. Enforced by `npm run check:spacing`.
- One left edge on article pages (title, image, text, share bar).
- Line limits on the text element, padding on its wrapper (fixes clipped titles).
- Element defaults live in `@layer base` (see bug fix B1).
- Definition of done and change process (issue → branch → PR with Storybook link).

## 3. Component library (new)

| Folder | Components |
| --- | --- |
| `app/components/ui/` | `Button` / `ButtonLink` (primary, secondary, outline, ghost, inverse, onDark, **social**), `TextLink`, `Tag` / `TagList`, `SectionLabel` (auto / onDark / brand, swaps icon in dark mode), `Avatar`, `TextField`, `Spinner`, `Skeleton`, `StateMessage`, `cn()` |
| `app/components/content/` | `ArticleCard` (vertical / horizontal, whole card clickable), `Carousel` (visible prev/next, keyboard), `VideoCard`, `EventCard`, `AdSlot`, `NewsletterForm` |
| `app/components/layout/` | `Section` (tone + spacing), `SectionHeader`, `navigation.ts` (one source for nav and footer links) |
| `app/components/sections/` | `HomeSections`, `ArticleFeed` (+ `CategoryFilter`, `CategoryIntro`, `PartnerCard`), `ArticleLayout` (+ `AuthorByline`, `StickyPanel`), `AskAssistant`, `QueryState` |
| `lib/` | `content.ts` (CMS → component data), `queries.ts` (shared queries), `asset.ts` |

Old → new:

| Old (deleted) | New |
| --- | --- |
| `Posts`, `LatestArticles`, `LatestArticlesX`, `LatestArticlesHorizontalCard`, `MainPageFeaturedPost`, `TheBigStories`, `IndustryTrends`, `ResourcesCard` | `ArticleCard` + `HomeSections` / `ArticleFeed` |
| `Blogcarousel`, `VideoCarousel`, `EventCarousel`, `LogoCarousel` | `Carousel` + `VideoCard` / `EventCard`, `FostLogoMarquee.tsx` |
| `BlogPosts`, `IndustryPosts` (two copies of the article page) | `ArticleLayout` (one) |
| `CategoryDescription` | `CategoryIntro` + `PartnerCard` |
| `SectionBadge` | `SectionLabel` |
| `AuthorAvatar` | `Avatar` + `AuthorByline` |
| `Tag` (old) | `ui/Tag` |
| `Loader`, `LoaderTextAnimation` | `Spinner`, `Skeleton`, `StateMessage` |
| `ShareModal`, `SharePost` | `Share` (`ShareBar`) |
| `NewsletterSection`, `FooterSubscribeForm` | `NewsletterBanner` + `NewsletterForm` |
| `BackToBlogBtn`, `BackToBlogFooter` | Back link in `ArticleLayout` |
| `fontTypes.ts`, `getYTIds.ts`, `createArrayFromString.ts` | No longer needed |

## 4. Bug fixes (visible on live today)

| # | Problem on live | Fix |
| --- | --- | --- |
| B1 | Heading size classes ignored (global `h1`–`h4` CSS beat Tailwind) | Element defaults moved into `@layer base` |
| B2 | Related articles query had JavaScript pasted into the URL | `getRelatedPosts` rewritten (same category, fallback to latest) |
| B3 | Category filter gave no feedback | Result count under the pills ("3 articles in …"); intro only when the CMS has one. No "Clear filter": only one category can be picked, "All" resets |
| B4 | Video titles clipped at the card edge | Max 4 lines, padding on wrapper |
| B5 | Event cards overflowing on tablet | Long city names wrap (2 lines max) |
| B6 | Navbar wrapping on tablet | Menu button up to 1024px |
| B7 | Sidebar ads squashed | Ads keep their size |
| B8 | Article text centred, not aligned with title and share bar | Text left-aligned on the same edge |
| B9 | Section label icons invisible on white labels | Dark twins `public/*-dark.svg` |
| B10 | Double-numbered lists in CMS blocks | List styles only for plain CMS lists |
| B11 | Category intro: heading much bigger than description in some categories | Heading and description use the type scale |
| B12 | Page container lost its side margins at large widths | `container-page` keeps gutters |
| B13 | Footer logo small (28px high on live; collapsed to ~50px wide in an earlier preview) | Same size as the header logo (44px high, width from its ratio); rule in DESIGN.md › Logo rule |

## 5. Responsiveness (checked on live vs preview, 4 Dec 2026)

Checked at phone (390px), tablet (820px) and small laptop (1024px) on Home, Blog,
an article, Industry and Pulse. Neither version scrolls sideways.

| Where | Live site today | Preview (this branch) |
| --- | --- | --- |
| Page edges, phone | Logo, welcome text and "Find out more" touch the screen edges | `container-page` keeps 16px side margins on phones, 32px from tablet up |
| Header, tablet | Breaks onto two rows (buttons under the logo), "APIMasters" touches the edge, 121px tall | One row at every width (69px); links move into the menu button below 1024px, Sponsor/Events stay visible from 640px |
| Article, tablet | Two columns kept, sidebar squeezed, labels wrap | One column below 1024px; sidebar moves under the article |
| Article title, phone | Fills the whole first screen (6 lines) | `h1` on phones, `display` from tablet up (2–3 lines on a phone) |
| Table of contents, phone/tablet | Only at the very bottom, ~9,400px down | Not shown (desktop sidebar only) |
| Byline, phone | "7 min read" wraps | Byline wraps as a unit, read time stays on one line |
| Carousels, phone | Arrows sit on top of the cards | Arrows below the cards, cards swipe |
| Event cards, tablet | Long city names overflow | Date and city wrap, max 2 lines |
| Video titles | Clipped at the card edge | Max 4 lines, inside the card padding |
| Category intro cards | (new layout) | Logo + button on one row; stack automatically when the card is narrower than 24rem |
| Article sidebar, desktop | Full-height dark column from under the header, square edges, content sticky (may be cut off when taller than the screen) | Same full-height square column; the panel sticks under the header and scrolls independently of the article (hover it and scroll), scrollbar hidden |
| Article sidebar, phone/tablet | Dark band at the very end of the article (TOC + ads) | No table of contents; ads in a dark card after the article |

**Still open:** ads stretch to full width on tablets (a 1000×2400 ad shows ~1,800px tall).
Proposed fix: cap ad slots at ~420px and place two side by side on tablets; to be done
together with the new ad sections.

## 6. Visual changes vs live (please review)

Kept after review:

- One orange: buttons, newsletter banner and logo badge are flat `brand` (were orange→red gradients); hover is a lighter, brighter orange (#FF7A29); orange text links keep the brand orange and get a thicker underline on hover.
- Section labels: smaller (about 28px); in dark mode they take the card colour (#1C2338), no outline (earlier white version replaced on request).
- Dark mode: more contrast. Darker page (#070A13), lighter cards and labels (#1C2338), no outlines; header and full-width bands stay dark.
- Social share icons: ink in light mode, white in dark mode, orange on hover.
- Article sidebar: no inner scrollbar; panel scrolls with the page and then sticks.
- Spacing standardised to the tokens (tightest changes: Privacy, Code of conduct, Creator, 404, Pulse tops; footer gaps).

Reverted to match live (on request): "Sponsored" tag and rounded corners on ads, greyed "Past event" cards, event sorting, "FOST" prefix on event titles, category intro layout.

Changed on request after the website review (7 Dec): welcome bar text is now the one-line promise "Independent news and insights on APIs and AI, from the people who build them."; only upcoming events are shown (past events are dropped, CMS order kept).

Still waiting for a decision (changed in the preview, not on live): sticky header,
orange avatar ring, rounded Resources cards, email placeholder "Your email address",
"Find out more" pill in the welcome bar, large bold lead paragraph in articles.

## 7. Tooling

- Storybook 11 (`npm run storybook`, `npm run build-storybook`): Website pages with
  real CMS snapshot, Foundations (tokens, spacing, type), Component specs, Library.
- `npm run check:spacing` (`scripts/check-spacing.mjs`), `npm run typecheck`.
- Storybook **Foundations › Icons**: every icon and logo with its light/dark versions, where it is used, and Download/Open links; lists unused files that can be deleted. New files: `public/quote-icon.svg`, `public/quote-icon-light.svg`.
- Storybook toolbar **Live Preview** link to the running site (`.storybook/manager.ts`;
  URL from `STORYBOOK_LIVE_PREVIEW_URL` → `NEXT_PUBLIC_SITE_URL` → beat.joinfost.io, set in
  `.storybook/main.ts`). No staging URL exists in the project yet: set one when available.
- New dependency: `tailwind-merge`. New dev dependencies: Storybook and addons, Vite,
  `@tailwindcss/vite`, `remark-gfm`.

## 8. Not done yet

- `/webinars` still uses its own styles (`app/styles/legacy.css`).
- Fonts still load from a Google Fonts `@import`; move to `next/font`.
- Ad slots: width cap on tablets (see section 5) and the new ad sections.
- Not tested with a real `next build` against the CMS (the sandbox cannot reach it):
  deploy a preview (e.g. Vercel preview) before merging.

---

## Log

| Date | Change |
| --- | --- |
| 2026-12-04 | Event cards and category intro restored to the live design; past-event styling removed |
| 2026-12-04 | One orange; article sidebar without inner scroll |
| 2026-12-04 | Share bar aligned with article text; social icon variant (light/dark, hover); spacing tokens applied everywhere + `check:spacing`; this changelog |
| 2026-12-04 | Category intro: event and sponsor cards share one layout (label, logo, button at the bottom, equal height); event card icon visible on dark; single gap below the cards (rule: no doubled section gaps); "Clear filter" removed |
| 2026-12-04 | Category intro cards: two per row; logo left + button right on one row like live, stacking automatically when the card is narrower than 24rem (container query) |
| 2026-12-04 | Blog feed label back to "Latest Articles" (as live) instead of repeating the selected category |
| 2026-12-04 | Hover orange changed from darker (#D45200) to lighter and brighter (#FF7A29); text links keep brand orange with a heavier underline on hover |
| 2026-12-04 | New "Related articles" icon (`public/related-icon.svg`, from design) + dark twin `related-icon-dark.svg` |
| 2026-12-04 | Hover orange one tone stronger: #FF7A29 |
| 2026-12-04 | Responsiveness section: live vs preview comparison at phone, tablet and laptop widths |
| 2026-12-04 | Storybook toolbar "Live Preview" button (configurable URL, opens in a new tab) |
| 2026-12-07 | Footer logo fixed: same size as header (44px high), logo rule added |
| 2026-12-07 | Article sidebar back to the live shape on desktop: full-height square dark column from under the header |
| 2026-12-07 | Pulse in purple (Ask/Download buttons, Quotes label, card borders, glow) per the Tech Pulse mockup; quote cards one per row with a single meta line; Storybook plays back real answers captured from the live search |
| 2026-12-07 | Pulse: quote icon from the mockup; light purple page background in light mode |
| 2026-12-07 | Pulse: purple glow removed; search field has a 1px purple border (visible in dark mode) and a purple focus ring (`TextField accent="pulse"`) |
| 2026-12-07 | Storybook Icons page (download any icon or logo); Pulse quote icon saved as files |
| 2026-12-07 | Welcome bar: one-line promise; only upcoming events shown; Storybook "Future updates" page (roadmap from the website review) |
| 2026-12-07 | Ads: small grey "Partner" caption above every ad, outside the image (Ad rule in DESIGN.md) |
| 2026-12-07 | Ads: the "Partner" label is now a small tag pill (neutral Tag), still above the ad |
| 2026-12-07 | Sponsors heading: one line on desktop again (width cap removed), balanced two-line wrap on smaller screens |
| 2026-12-07 | Welcome bar redesigned (option A, gradient kept): FOSTBeat chip, promise with bold lead, quiet "Read our story →" text link instead of the orange button |
| 2026-12-07 | Welcome bar: FOSTBeat chip removed; "Read our story →" is now a translucent pill button (white border, light fill, brighter on hover) |
| 2026-12-07 | Section spacing to news-site practice: 48px desktop / 32px phones (was 64/48); same-background sections share one gap automatically; first homepage section starts 32px under the top bar |
| 2026-12-07 | Publication date ("26 Nov 2026", from Strapi publishedAt) in the article byline and on article cards |
| 2026-12-07 | Welcome bar button: black pill, orange on hover |
| 2026-12-07 | Section labels: 12px / ~28px tall, 16px icon; dark mode and dark sections use the card colour #161A29 with a #2A2F45 border instead of white; original icons used in both themes |
| 2026-12-07 | Welcome bar button: arrow icon right after the text, content centred in the pill |
| 2026-12-07 | Dark mode contrast: page #070A13, cards and labels #1C2338, outlines removed; header and full-width bands use #0B0F1C |
| 2026-12-07 | Article cards show one category (rule); blog page in dark mode: event partner card uses the card colour; sponsor card stays white for logos |
| 2026-12-07 | Resources label icon = Related articles icon without the orange circle (`resources-icon.svg`, `-dark`) |
| 2026-12-07 | Article sidebar (table of contents + ads) scrolls independently of the article text on desktop, scrollbar hidden |
| 2026-12-07 | Removed the "In this article" menu box on phones and tablets; the table of contents is desktop-only |
| 2026-12-07 | Empty paragraphs at the very start of an article (left in Strapi) are removed when the page is built (`lib/toc.ts`), so the gap under the hero image is always 32px |
| 2026-12-07 | Grey text darker in light mode: meta text (`fg-subtle`, e.g. author role, date, read time) #6b7280 → #4b5263; secondary text (`fg-muted`, e.g. excerpts) #4b5263 → #3a4150 so it stays one step stronger |
| 2026-12-07 | Interaction states made consistent: whole-card focus ring on article cards (`card-focus`); hover border on text fields; disabled = 50 % + not-allowed cursor on buttons and fields; 200 ms transitions; no press scale or arrow movement with "reduce motion"; new Storybook pages Library → Interaction states (every state side by side) and Library → Interactions (7 step-by-step flows: mobile menu, theme, newsletter, Pulse, category filter, carousel, share) |
| 2026-12-07 | Interaction spec for every interactive component (trigger, what happens, keyboard, screen reader) in Library → Interactions → How each component responds; 2 more step-by-step demos: article card keyboard focus, table of contents jump (9 in total) |
| 2026-12-07 | Welcome bar text now follows the business plan positioning: **"A clear signal on the future of software technologies"** for API, AI and digital business decision-makers. (replaces "Independent news and insights on APIs and AI…", which clashed with "not breaking news" and the 11-section scope) |
| 2026-12-07 | Step-by-step demos moved onto the components' own stories (Interactions tab): Navbar (theme toggle), Navbar: mobile menu, Category filter, Article: byline, share, contents (copy link + contents), Newsletter banner, Article cards (keyboard), Carousel, Newsletter, Pulse page. The separate Interactions group is removed; the spec page is Library → How components respond |
| 2026-12-07 | Cards (article, video, event, ad) no longer show an outline when clicked or focused: keyboard focus looks like hover, deeper shadow and orange title. Buttons, links and fields keep the orange focus ring |
| 2026-12-07 | Cards rely on shadow only: removed the orange border on event cards and the purple border on Pulse answer cards (they now use the standard card shadow) |
| 2026-12-07 | Accessibility (colour contrast) fixed on every story: text on orange is now ink #111525 instead of white (5.9:1, was 3.0:1); orange text on light backgrounds (links, current menu item, "View all", outline buttons, section titles) uses a deeper orange #B84500 in light mode (5.0:1, was 2.8:1), bright orange stays in dark mode and on dark areas; newsletter success message on dark is white instead of green |
| 2026-12-07 | Pulse gradient deepened to #7C4DFF → #5A3FD1 (was #BE8EFF → #624CD8) so white text passes AA along the whole button (4.8–6.9:1, was 2.5:1 at the light end); hover now darkens slightly instead of lightening |
| 2026-12-07 | Article card titles turn the bright brand orange #FC6200 on hover/focus (allowed for large bold text, 3:1); Pulse button hover lightens slightly (105 %) and keeps 4.6:1 contrast |
| 2026-12-07 | One hover orange everywhere: video titles, menu links and text links now turn the same bright orange #FC6200 as the article card titles on hover |
| 2026-12-07 | Everything on orange is ink, icons included: the orange "Explore this article" and "Share this article" labels now use the ink icon (`-dark.svg`) instead of the white one; the video play button turns orange with an ink icon on hover |
| 2026-12-07 | Newsletter field on the orange panel stays white with ink text in dark mode too (new `TextField` tone `onBrand`, ink focus ring because an orange ring is invisible on orange) |
| 2026-12-07 | Cards in the same row are always the same height: grids stretch cards to the tallest, carousel slides stretch their card (`Carousel` items are flex), the author/date line sits at the bottom. Horizontal cards (Latest Articles, Related articles) have a 4:3 image and titles of max 2 lines from tablet up, so every card in the list is the same height and no text is cut mid-line |
| 2026-12-09 | Large orange titles back to the bright brand orange #FC6200: category titles ("AGENTS") and the highlighted words in the sponsors title ("FOST Paris"). Brand decision, recorded in DESIGN.md: 2.8:1 on the peach page, just under WCAG 3:1 for large text. Small orange text (links, current menu item, outline buttons) stays #B84500 |
| 2026-12-09 | Back to the live site's orange: white text and icons on orange (buttons, pills, tags, labels, newsletter box), and #FC6200 for all orange text, no more #B84500. Brand decision recorded in DESIGN.md with the accessibility gap it leaves (3.0:1 and 2.8:1, under WCAG AA) and the accessible fallback if it is ever revisited. Replaces the 7 Dec ink-on-orange and dark-orange-text changes |
| 2026-12-09 | Pulse answer boxes styled as on the live site: 1px purple outline (#A18EFF) instead of the shadow, quote 18px medium in the main text colour (white in dark mode), speaker name and "role at company - event" on two grey lines. Defined in DESIGN.md as the one exception to "no border on cards" |
| 2026-12-09 | Video card titles always take 2 lines (`line-clamp-2 min-h-[2lh]`, was up to 4): short titles keep the space, long ones end with "…", so video cards line up everywhere |
| 2026-12-09 | Dark mode a step lighter: page #070A13 → #0D1120, alternate sections #0B0F1C → #121729, cards and labels #1C2338 → #232B45, raised #252D45 → #2C3552, borders #2A2F45 → #333B56. Cards stand out slightly more than before (1.34:1 against the page, was 1.27:1); text still passes on cards (body 11.4:1, grey 6.1:1, smallest grey 4.5:1). Footer, events and article sidebar stay on their fixed dark inks |
| 2026-12-09 | Text fields: hover turns the border orange (purple on Pulse) instead of dark grey/black. Storybook: Library → Interaction states is now live (Default column) and each story replays every state step by step in the Interactions tab, with clicks logged in Actions; new Library → Playground (Button, Text field, Tag) to change settings in Controls; the tabs are explained in Library → How components respond |
| 2026-12-09 | Carousel: card shadows no longer cut (16px of room around the scroll area, cancelled by negative margins). Storybook: article, video and event cards show their interactions step by step (hover, Tab, click) and every link click is logged in Actions with its address instead of leaving Storybook (videos → the YouTube video, events → their own joinfost.io event page, new tab) |
