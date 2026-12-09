/**
 * Step-by-step demos attached to the component stories (Storybook only).
 * Open a story and the Interactions tab under the preview to watch, pause or replay the steps.
 * Each function takes the element to look inside, so a story with several copies of a
 * component (e.g. two newsletter forms) can point it at one of them.
 */
import { expect, userEvent, waitFor, within } from "storybook/test"

type Step = (label: string, fn: () => Promise<void>) => Promise<void> | void

/** Navbar on a phone: open the menu, then close it with Escape. */
export async function playMobileMenu(root: HTMLElement, step: Step) {
  const c = within(root)
  const toggle = await c.findByRole("button", { name: "Open menu" })
  await step("Open the menu", async () => {
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute("aria-expanded", "true")
    await expect(c.getByRole("link", { name: /blog/i })).toBeVisible()
  })
  await step("Close it with Escape (focus returns to the button)", async () => {
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(toggle).toHaveAttribute("aria-expanded", "false"))
    await expect(toggle).toHaveFocus()
  })
}

/** Theme toggle: switch mode and back. Reads the start mode from the button's label. */
export async function playThemeToggle(root: HTMLElement, step: Step) {
  const html = document.documentElement
  const button = await within(root).findByRole("button", { name: /switch to (dark|light) mode/i })
  const next = /dark/i.test(button.getAttribute("aria-label") ?? "") ? "dark" : "light"
  const start = next === "dark" ? "light" : "dark"
  await step(`Switch to ${next} mode`, async () => {
    await userEvent.click(button)
    await waitFor(() => expect(html).toHaveAttribute("data-theme", next))
  })
  await step(`Switch back to ${start} mode`, async () => {
    await userEvent.click(button)
    await waitFor(() => expect(html).toHaveAttribute("data-theme", start))
  })
}

/** Newsletter: a wrong email is blocked, a real one shows the thank-you message. */
export async function playNewsletter(root: HTMLElement, step: Step) {
  const c = within(root)
  const field = await c.findByLabelText("Email address")
  const submit = c.getByRole("button", { name: /subscribe/i })
  await step("Email without @: the browser blocks it", async () => {
    await userEvent.type(field, "name.company.com")
    await userEvent.click(submit)
    await expect(field).toBeInvalid()
  })
  await step("Real email: thank-you message", async () => {
    await userEvent.clear(field)
    await userEvent.type(field, "ana@company.com")
    await userEvent.click(submit)
    await expect(await c.findByText(/thanks for subscribing/i, {}, { timeout: 3000 })).toBeVisible()
  })
}

/** Pulse: ask a question, see "Searching…", then the speaker answers. */
export async function playAskPulse(root: HTMLElement, step: Step, question = "MCP best practices") {
  const c = within(root)
  const field = await c.findByLabelText("Your question")
  await step("Type a question", async () => {
    await userEvent.clear(field)
    await userEvent.type(field, question)
  })
  await step("Ask and wait for the answers", async () => {
    await userEvent.click(c.getByRole("button", { name: /^ask/i }))
    await expect(await c.findByRole("button", { name: /searching/i })).toBeDisabled()
    await expect(await c.findByText(/Guttridge/, {}, { timeout: 5000 })).toBeVisible()
  })
}

/** Category filter: one category at a time; "All" clears it. */
export async function playCategoryFilter(root: HTMLElement, step: Step, first: string, second: string) {
  const c = within(root)
  const a = await c.findByRole("button", { name: first })
  const b = c.getByRole("button", { name: second })
  await step(`Pick "${first}"`, async () => {
    await userEvent.click(a)
    await expect(a).toHaveAttribute("aria-pressed", "true")
  })
  await step(`Pick "${second}": only one stays selected`, async () => {
    await userEvent.click(b)
    await expect(b).toHaveAttribute("aria-pressed", "true")
    await expect(a).toHaveAttribute("aria-pressed", "false")
  })
  await step('Click "All": back to every article', async () => {
    const all = c.getByRole("button", { name: "All" })
    await userEvent.click(all)
    await expect(all).toHaveAttribute("aria-pressed", "true")
    await expect(b).toHaveAttribute("aria-pressed", "false")
  })
}

/** Carousel: Next and Previous move by one screen of cards. */
export async function playCarousel(root: HTMLElement, step: Step) {
  const c = within(root)
  const next = await c.findByRole("button", { name: "Next" })
  const track = root.querySelector<HTMLElement>("[aria-roledescription=carousel] .snap-x")!
  await step("Next", async () => {
    await userEvent.click(next)
    await waitFor(() => expect(track.scrollLeft).toBeGreaterThan(0))
  })
  await step("Previous", async () => {
    await userEvent.click(c.getByRole("button", { name: "Previous" }))
    await waitFor(() => expect(track.scrollLeft).toBe(0), { timeout: 2000 })
  })
}

/** Share: copy the link; the button turns into "Link copied". */
export async function playCopyLink(root: HTMLElement, step: Step) {
  // Storybook's frame may not allow the real clipboard; stub it so the flow can be shown.
  Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => undefined }, configurable: true })
  const c = within(root)
  await step("Copy the article link", async () => {
    await userEvent.click(await c.findByRole("button", { name: "Copy link" }))
    await expect(await c.findByRole("button", { name: "Link copied" })).toBeVisible()
  })
}

/** Table of contents: clicking a heading marks it as the current location. */
export async function playTableOfContents(root: HTMLElement, step: Step) {
  const nav = await within(root).findByRole("navigation", { name: "Table of contents" })
  const links = within(nav).getAllByRole("link")
  const target = links[links.length - 1]
  await step(`Click "${target.textContent}" in the contents`, async () => {
    await userEvent.click(target)
    await expect(target).toHaveAttribute("aria-current", "location")
  })
}

/** Article card: Tab focuses the card; it looks like hover (deeper shadow, bright orange title), with no outline. */
export async function playCardKeyboard(root: HTMLElement, step: Step) {
  const card = root.querySelector("article")!
  const link = card.querySelector("a")!
  await step("Press Tab", async () => {
    await userEvent.tab()
    await expect(link).toHaveFocus()
  })
  await step("Deeper shadow and orange title, no outline", async () => {
    const brand = getComputedStyle(document.documentElement).getPropertyValue("--color-brand").trim()
    await waitFor(() => expect(getComputedStyle(card).boxShadow).toContain("0.1)"))
    await expect(getComputedStyle(card).outlineStyle).toBe("none")
    const probe = document.createElement("span")
    probe.style.color = brand
    document.body.append(probe)
    const brandRgb = getComputedStyle(probe).color
    probe.remove()
    await waitFor(() => expect(getComputedStyle(link).color).toBe(brandRgb))
  })
}

/**
 * Cards are links. In Storybook a click must not leave the page, so the link-logger
 * decorator (.storybook/link-logger.tsx) stops the navigation and writes the address
 * to the Actions tab instead. This demo hovers, focuses and clicks the first card,
 * then checks where it would go.
 */
export async function playCardLink(
  root: HTMLElement,
  step: Step,
  opts: { kind: string; expectHref: RegExp; newTab: boolean },
) {
  const { installPseudoStates } = await import("./pseudo-states")
  installPseudoStates()
  const link = root.querySelector<HTMLAnchorElement>("a[href]")!
  const card = (link.closest("article") as HTMLElement) ?? link
  const pause = (ms = 700) => new Promise((r) => setTimeout(r, ms))
  await step(`${opts.kind}: hover (deeper shadow, orange title, picture zooms)`, async () => {
    card.parentElement!.classList.add("sb-force-hover")
    await pause()
    card.parentElement!.classList.remove("sb-force-hover")
  })
  await step(`${opts.kind}: keyboard focus with Tab`, async () => {
    link.blur()
    ;(document.activeElement as HTMLElement | null)?.blur?.()
    await userEvent.tab()
    await waitFor(() => expect(link).toHaveFocus())
    await pause()
  })
  await step(`${opts.kind}: click (address logged in Actions)`, async () => {
    await expect(link.href).toMatch(opts.expectHref)
    if (opts.newTab) await expect(link).toHaveAttribute("target", "_blank")
    await userEvent.click(link)
  })
}
