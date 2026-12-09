# FOSTBeat design system

How the site's UI is built and how changes to it are made. Storybook
(`npm run storybook`) is the visual reference; this file is the rulebook.

## Where things live

| What | Where |
| --- | --- |
| Design tokens (colour, type, radius, shadow, container) | `app/styles/tokens.css` |
| Base element styles, CMS article body (`.article`) | `app/globals.css` |
| Classes kept only for `/webinars` (do not use) | `app/styles/legacy.css` |
| Primitives: Button (incl. `social` icon variant), TextLink, Tag, SectionLabel, Avatar, TextField, Spinner, Skeleton, StateMessage | `app/components/ui/` |
| Content components: ArticleCard, VideoCard, EventCard, AdSlot, Carousel, NewsletterForm | `app/components/content/` |
| Layout: Section, SectionHeader, navigation links | `app/components/layout/` |
| Page sections (data-fetching wrappers + presentational parts) | `app/components/sections/` |
| CMS → component data mapping | `lib/content.ts` |
| Query keys and fetchers shared by server prefetch and client | `lib/queries.ts` |
| Storybook config, CMS snapshot and mock API | `.storybook/` |
| Every change made vs the live site, for the developer | `CHANGELOG-design-system.md` (also Storybook › Changelog) |
| Spacing rule check | `scripts/check-spacing.mjs` (`npm run check:spacing`) |
| Every icon and logo, light/dark, downloadable | Storybook › Foundations › Icons (`docs/Icons.mdx`, `docs/IconGallery.tsx`) |

## Rules

1. **Tokens only.** No raw hex colours, `text-[13px]`-style sizes, arbitrary radii or
   shadows in components. Use the token utilities (`bg-surface`, `text-fg-muted`,
   `text-h3`, `rounded-card`, `shadow-card`, `container-page`). If nothing fits, add a
   token to `tokens.css` in the same PR and explain why.
2. **Theme-aware by default.** Use the semantic colours (`canvas`, `surface`, `fg`,
   `border` …); they switch with `data-theme`. Avoid `dark:` overrides unless a
   component genuinely differs between themes.
3. **Reuse before you build.** Check Library › Primitives and Components first. A new
   variant of an existing component beats a new component.
4. **Presentational components take props.** Data fetching lives in the `…Section`
   wrappers; the visual part must render in Storybook from props alone.
5. **Every component handles real content:** long titles (clamped), missing images
   (fallback), empty, loading (skeleton with the final footprint) and error states.
6. **Accessible by default:** visible focus (`focus-ring`), keyboard operable, external
   links say they open a new tab, decorative images have `alt=""`, motion respects
   `prefers-reduced-motion`. Check the Accessibility panel in Storybook.
7. **Element defaults stay in `@layer base`.** Unlayered CSS beats every Tailwind
   class; this is what made heading classes silently fail before December 2026.
8. **`cn()` for class names.** It resolves conflicts, so a `className` passed to a
   component reliably overrides its defaults.

## Colour rules

- **One orange.** `brand` (#FC6200) for every orange you see. `brand-hover`
  (#FF7A29, clearly lighter and brighter) only as the hover fill of orange
  buttons and icons. Orange text links keep `brand` on hover and get a thicker underline. `tag` (#FFB869, light peach) only
  for category tags. No other orange, no orange-to-red gradients. The only gradient
  is `bg-welcome-gradient` (ink → brand).
- **Pulse is purple.** On Pulse pages purple replaces orange as the main colour:
  `accent-pulse` (#A18EFF) for labels and card borders (deep `pulse-to` #624CD8 for
  label text on light pages), and the `pulse` button variant (gradient #BE8EFF →
  #624CD8) for Ask and Download. no glow or purple shadows. Fields on Pulse use `TextField accent="pulse"`:
  1px purple border (always visible) and a purple focus ring. In light mode the Pulse page sits on
  `pulse-canvas` (#F3F0FF, light purple) instead of the peach canvas. The Quotes label
  uses the mockup's quote icon (purple square, quote marks cut out). Purple is never
  used outside Pulse; the site header and footer stay orange.
- **Section labels are always dark:** ink pill in light mode; in dark mode and on
  always-dark sections they take the card colour (#1C2338), no outline. 12px
  uppercase, 16px icon, about 28px tall. The original icons (white parts) work
  everywhere; the `-dark.svg` twins are kept as spares.
- **Dark mode contrast:** page #070A13, cards and labels #1C2338 (same colour),
  no outlines on cards or labels. Full-width bands and the header stay dark
  (`canvas-muted` #0B0F1C); only cards use the lighter surface.
- **Social icons follow the theme:** ink square with white icon on light pages,
  white square with ink icon on dark pages, orange on hover.
- **Hover:** filled controls go to `brand` (social icons, outline buttons) or
  `brand-hover` (orange buttons). No movement on hover except arrows and card images.

- **Orange and contrast (brand decision, 9 Dec 2026, matches the live site):**
  - **One orange for everything: #FC6200.** Orange text (links, current menu item, "See all",
    outline buttons, category titles, footer headings) and orange fills use the same brand orange
    in both themes. No darker text orange.
  - **Text and icons on orange are white** (`text-on-brand`, buttons, pills, tags, labels,
    newsletter box, play button on hover). The newsletter field on orange stays white with ink text.
  - **Known accessibility gap (accepted):** white on #FC6200 is 3.0:1 and #FC6200 on the peach page is
    2.8:1 (3.05:1 on white). WCAG AA asks 4.5:1 for normal text and 3:1 for large text, so the
    Storybook Accessibility tab flags small orange text and orange buttons as contrast failures.
    This is intentional; do not "fix" it without a brand decision. If it is ever revisited, the
    accessible options are ink #111525 text on orange (5.9:1) and #B84500 for small orange text (5.0:1).
  - On areas that are dark in both themes (footer, event cards, article sidebar) #FC6200 text passes
    (5:1 or more).
  - **Hover orange is the same #FC6200** (card titles, video titles, menu links, text links).
  - The Pulse gradient (#7C4DFF → #5A3FD1) carries white text at 4.8:1 or more along its whole width;
    hover lightens it by 5 % only (brightness 105 %, still 4.6:1).

## Logo rule

- One logo size everywhere: **44px high** (`h-11 w-auto`), header and footer. Below
  that the tagline "Tracking the future of software" becomes unreadable.
- Width always follows the logo's own proportions (`w-auto`); never set both height
  and width. Light pages use `fostBeatLogo.svg`, dark pages `fostBeatLogo-dark.svg`.

## Ad rule

- Ads are shown exactly as uploaded: no cropping, rounding, overlay or tag on the image.
- Every ad has a small **"Partner"** tag (the neutral `Tag` pill) directly above it,
  outside the image (`AdSlot`; `tone="onDark"` on always-dark panels such as the
  article sidebar).

## Spacing rules

Every space between two things is one of these tokens. `npm run check:spacing`
fails the build when a raw number (`mt-8`, `gap-10`, `py-24`…) is used for layout.

| Token | Value | Use |
| --- | --- | --- |
| `inline` | 8px | items on one line: icon ↔ text, tags, buttons side by side, small offsets |
| `stack` | 12px | stacked items inside a card or panel; list items; label → title |
| `card` | 24px | padding inside every card; gap inside a page header (tag → title → byline) |
| `grid` | 24px | between cards in grids, lists, carousels, footer columns |
| `block` | 32px | page top under the navbar; heading → content; main column ↔ sidebar |
| `section-sm` / `section` | 32px / 48px | top and bottom of every section (phone / tablet up), page bottom |

Page skeleton (every page):

1. Navbar → content: `pt-block` (32px).
2. Page title → first content: `mb-block` / `mt-block` (32px).
3. Each band of content is a `<Section>`: 32px / 48px top and bottom, never set by hand.
   (News-site practice: 48–64px between sections on desktop, 32–48px on phones; we use
   the lower end so readers see more stories per scroll.)
4. Last content → footer: `pb-section`.
5. Two sections in a row with the same background share one gap: the second drops
   its top padding automatically (`data-tone` on `<Section>`, rule in `globals.css`).
6. The first section after the homepage bar starts 32px down (`data-page-bar`).

Allowed exceptions (checked by the script): sizing inside primitives in
`app/components/ui/` (button, tag, input padding), `px-*`/`py-*` up to 16px for the
padding of a control (pills, menu items), and optical nudges of 2px or less.

**One left edge.** Back link, tags, title, byline, image, article text and share bar
start at the same x. Article text is capped at 760px for line length but never
centred.

## Responsive rules

- Widths: phone < 640px, tablet 640–1023px, desktop ≥ 1024px (Tailwind `sm`, `lg`).
- Content never touches the screen edge: always inside `container-page`.
- Header stays one row at every width; links move into the menu below 1024px.
- Two-column layouts (article + sidebar) become one column below 1024px.
- Article sidebar on desktop: sticks under the header and scrolls independently of
  the article text (scrollbar hidden, scrolling does not leak to the page).
- Carousel controls never cover content.
- Components that sit in columns of varying width (e.g. partner cards) adapt to
  their own width with container queries (`@container`, `@sm:`), not the screen.
- Check every change at 390, 820 and 1280px, light and dark, before review.

## Dark mode palette

- Page #0D1120, alternate sections #121729, cards and labels #232B45, raised #2C3552, borders #333B56.
  Cards must stay clearly lighter than the page (at least 1.3:1); footer, events and article sidebar
  keep their fixed dark inks.

## Card rules

- Article cards show **one** category tag (the first, main category); the article
  page shows all of them.
- Cards are the same colour as section labels in dark mode (#1C2338), no outline.
- No border on any card (article, video, event, ad): cards are separated by shadow only.
  Hover and keyboard focus deepen the shadow; they never add an outline.
- **Exception, Pulse answer boxes (as on the live site):** 1px purple outline (`accent-pulse`
  #A18EFF), no shadow, card radius and padding. Quote in the main text colour (white in dark mode),
  18px medium; under it the speaker on two grey lines (`fg-muted`, 18px): the name, then
  "Role at Company - Event".
- Sponsor cards stay white in both themes, because sponsor logos are made for white.
- Cards in the same row or carousel are **always the same height**: the shorter ones stretch to
  the tallest and the author/date line sits at the bottom. Same for partner cards in a category intro.
  In lists (Latest Articles, Related articles) horizontal cards keep one height: 4:3 image, title max
  2 lines, excerpt max 3. Text is always cut with "…", never mid-line.
- **Video card titles are always 2 lines high**: shorter titles keep the space of 2 lines, longer
  ones end with "…" after 2 lines, so every video card is the same height everywhere.
- Buttons inside cards and in the navbar are the **small** size (36px high, 14px text).

## Interaction states

Every interactive element follows the same five states. See them side by side in
Storybook → Library → Interaction states; watch real flows in each component story's Interactions tab.

| State | Rule |
| --- | --- |
| Hover | Colour changes only (fill, text or border), never size or layout. Cards: deeper shadow, image zoom 3 %, title turns orange. Text fields: the border turns orange (purple on Pulse), never black. Ads: no hover effect. Only on devices with a mouse. |
| Keyboard focus | 2 px orange ring, 2 px away from the element (`focus-ring`). Cards (`card-focus`) get no outline: keyboard focus looks like hover (deeper shadow, orange title). Text fields: 2 px ring, purple on Pulse. Never remove a focus style without replacing it. |
| Pressed | Buttons scale to 97 %. Links have no pressed state. |
| Disabled | 50 % opacity, not-allowed cursor, no shadow. Use the real `disabled` attribute. |
| Motion | Colour and shadow: 200 ms. Image zoom: 500 ms. With "reduce motion" on, no zoom, no press scale, no arrow movement. |

New interactive components must reuse `Button`, `TextLink`, `TextField`, `focus-ring` or `card-focus`
instead of their own hover/focus classes. A new user flow (form, menu, toggle) gets its steps in `.storybook/plays.ts`, attached to the
component's own story with `play` (watch them in its Interactions tab).
What each component does when used (trigger, result, keyboard, screen reader) is defined in
`docs/InteractionSpecs.mdx` (Storybook → Library → How components respond); add a row for every new interactive component.

## Line spacing

- Text styles fix size and line height together (titles 1.1–1.3, interface 1.4–1.5,
  reading 1.6+). Never add `leading-*` in components.
- Line limits: article card title 3, excerpt 3, video title 4, event title 2.
- Line limits go on the text element; padding goes on its wrapper.
- Full anatomy per component: Storybook › Foundations › Component specs.

## Definition of done for UI changes

- [ ] Uses tokens and library components (rules 1–3)
- [ ] Stories added or updated: default, variants, long content, missing data,
      loading/empty/error, dark theme, phone viewport
- [ ] Checked at 390, 820 and 1280px (Responsive rules)
- [ ] No new Accessibility panel violations
- [ ] `npm run typecheck`, `npm run lint`, `npm run check:spacing` and `npm run build-storybook` pass
- [ ] PR includes before/after screenshots or the Storybook link

## Change process (GitHub + Storybook + Claude)

1. Open an issue describing the change (what, where, why). Label it `design`.
2. Build it in a branch: component and stories first, then wire it into pages.
   When working with Claude, point it at this file and the relevant stories.
3. Open a PR with screenshots or the Storybook preview link. One reviewer checks
   the code; one checks the result in Storybook (light, dark, phone).
4. Merge. The Storybook is the record of what the site looks like.

When Figma is introduced later, its variables should mirror the names in
`tokens.css` and its components the ones in Library, so design and code stay in sync.

## Storybook Live Preview link

The toolbar has a **Live Preview** button that opens the running website in a new
tab. It is defined in `.storybook/manager.ts` (a toolbar tool, no extra addon) and its
URL is set at build time in `.storybook/main.ts` (`env`), in this order:

1. `STORYBOOK_LIVE_PREVIEW_URL`: the dev/staging site (set this once one exists)
2. `NEXT_PUBLIC_SITE_URL`: the project's site URL
3. `https://beat.joinfost.io`: the project's default (`lib/site.ts`)

To change it, set the variable where Storybook is built, then rebuild:

```bash
STORYBOOK_LIVE_PREVIEW_URL=https://staging.example.com npm run build-storybook
# or for local work
STORYBOOK_LIVE_PREVIEW_URL=http://localhost:3000 npm run storybook
```

`.env*` files are git-ignored in this repo, so put the variable in the hosting/CI
settings (e.g. the Vercel project that builds Storybook) or your local `.env`.
Only `http(s)` URLs are accepted; anything else falls back to beat.joinfost.io.

## Refreshing the Storybook content snapshot

The Website stories use a snapshot of real CMS content in `.storybook/fixtures/`
(images in `.storybook/public/cms/`). To refresh it, update `lists.json` and the
article HTML files, then run `npm run storybook:fixtures`.
