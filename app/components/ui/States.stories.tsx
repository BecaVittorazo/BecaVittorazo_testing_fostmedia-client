import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ReactNode } from "react"
import { FiLinkedin } from "react-icons/fi"
import { toArticleSummary, toEvent, toVideo } from "@/lib/content"
import { fixtures } from "@/.storybook/mocks/cms"
import { ForceState, installPseudoStates, type PseudoState } from "@/.storybook/pseudo-states"
import { action } from "storybook/actions"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { playThemeToggle } from "@/.storybook/plays"
import ThemeToggle from "../ThemeToggle"
import { ArticleCard } from "../content/ArticleCard"
import { EventCard, VideoCard } from "../content/MediaCards"
import { Button, TextField, TextLink } from "."

/**
 * Every interactive element, shown in each state side by side:
 * Default · Hover · Keyboard focus · Pressed · Disabled.
 * Switch the toolbar theme to see dark mode. The rules are in DESIGN.md → Interaction states.
 */
const meta = {
  title: "Library/Interaction states",
  parameters: { layout: "padded" },
} satisfies Meta
export default meta
type Story = StoryObj

type Col = { label: string; state?: PseudoState; disabled?: boolean }
const COLS: Col[] = [
  { label: "Default" }, // live: try it with the mouse and keyboard
  { label: "Hover", state: "hover" },
  { label: "Keyboard focus", state: "focus" },
  { label: "Pressed", state: "active" },
  { label: "Disabled", disabled: true },
]

function Grid({
  rows,
  cols = COLS,
  dark,
  cellClass = "",
}: {
  rows: { name: string; render: (c: Col) => ReactNode | null }[]
  cols?: Col[]
  dark?: boolean
  cellClass?: string
}) {
  return (
    <div className={`overflow-x-auto rounded-card p-card ${dark ? "bg-ink text-on-ink" : "bg-canvas text-fg"}`}>
      <table className="border-separate border-spacing-x-4 border-spacing-y-3 text-left">
        <thead>
          <tr>
            <th />
            {cols.map((c) => (
              <th key={c.label} className="text-caption font-semibold uppercase tracking-wide opacity-70">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th className="pr-4 align-middle text-body-sm font-semibold">{r.name}</th>
              {cols.map((c) => {
                const content = r.render(c)
                return (
                  <td key={c.label} className={`align-middle ${cellClass}`}>
                    {content === null ? (
                      <span className="text-caption opacity-50">n/a</span>
                    ) : c.label === "Default" ? (
                      // The Default column is live: hover, click and Tab into it yourself.
                      // The Interactions tab replays each state on it, step by step.
                      <div data-live={r.name} className="contents">
                        {content}
                      </div>
                    ) : (
                      <ForceState state={c.state}>{content}</ForceState>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Section = ({ title, note, children }: { title: string; note: string; children: ReactNode }) => (
  <section className="mb-block">
    <h3 className="text-h4 font-semibold text-fg">{title}</h3>
    <p className="mb-stack mt-1 max-w-3xl text-body-sm text-fg-muted">{note}</p>
    {children}
  </section>
)


/** Logs every click to the Actions tab (Storybook's event log under the preview). */
const click = (name: string) => action(`${name}: click`)

type Step = (label: string, fn: () => Promise<void>) => Promise<void> | void
const pause = (ms = 700) => new Promise((r) => setTimeout(r, ms))

/**
 * Replays the states on the live (Default) column, row by row, so the Interactions tab
 * lists every step: hover, keyboard focus, press (with the click logged in Actions).
 * Hover and press use the same forced-state classes as the other columns, because a
 * script cannot move the real mouse; keyboard focus is real (the element gets focus).
 */
async function playStates(
  canvasElement: HTMLElement,
  step: Step,
  opts: { press?: (name: string) => boolean; focus?: boolean } = {},
) {
  installPseudoStates()
  const rows = Array.from(canvasElement.querySelectorAll<HTMLElement>("[data-live]"))
  for (const cell of rows) {
    const name = cell.dataset.live ?? ""
    const target = cell.querySelector<HTMLElement>("button, a, input") ?? cell
    await step(`${name}: hover`, async () => {
      cell.classList.add("sb-force-hover")
      await pause()
      cell.classList.remove("sb-force-hover")
    })
    if (opts.focus !== false) {
      await step(`${name}: keyboard focus`, async () => {
        target.focus()
        cell.classList.add("sb-force-focus")
        await waitFor(() => expect(target).toHaveFocus())
        await pause()
        cell.classList.remove("sb-force-focus")
        target.blur()
      })
    }
    if (opts.press?.(name)) {
      await step(`${name}: press (click logged in Actions)`, async () => {
        cell.classList.add("sb-force-active")
        await userEvent.click(target)
        await pause(400)
        cell.classList.remove("sb-force-active")
      })
    }
  }
}

/** Buttons: hover deepens or fills, focus shows the orange ring, pressed shrinks to 97 %, disabled fades to 50 %. */
export const Buttons: Story = {
  play: async ({ canvasElement, step }) => {
    await playStates(canvasElement, step, { press: () => true })
    await step("Disabled buttons ignore clicks", async () => {
      const disabled = within(canvasElement).getAllByRole("button", { name: "Subscribe" }).find((b) => b.hasAttribute("disabled"))
      await expect(disabled).toBeDisabled()
    })
  },
  render: () => (
    <>
      <Section
        title="Buttons"
        note="Hover changes the colour (never the size). Keyboard focus adds the 2 px orange ring. Pressed scales to 97 %. Disabled is 50 % opacity with a not-allowed cursor."
      >
        <Grid
          rows={[
            { name: "Primary", render: (c) => <Button disabled={c.disabled} onClick={click("Primary")}>Subscribe</Button> },
            { name: "Secondary", render: (c) => <Button variant="secondary" disabled={c.disabled} onClick={click("Secondary")}>Read more</Button> },
            { name: "Outline", render: (c) => <Button variant="outline" disabled={c.disabled} onClick={click("Outline")}>View all</Button> },
            { name: "Ghost", render: (c) => <Button variant="ghost" disabled={c.disabled} onClick={click("Ghost")}>Cancel</Button> },
            {
              name: "Social",
              render: (c) => (
                <Button variant="social" iconOnly shape="rounded" aria-label="LinkedIn" disabled={c.disabled} onClick={click("Social")}>
                  <FiLinkedin aria-hidden="true" />
                </Button>
              ),
            },
            { name: "Pulse", render: (c) => <Button variant="pulse" disabled={c.disabled} onClick={click("Pulse")}>Ask →</Button> },
          ]}
        />
      </Section>
      <Section title="Buttons on dark panels" note="Same rules on the dark sections and sidebar.">
        <Grid
          dark
          rows={[
            { name: "On dark", render: (c) => <Button variant="onDark" disabled={c.disabled} onClick={click("On dark")}>Event info</Button> },
            { name: "Primary on dark", render: (c) => <Button disabled={c.disabled} onClick={click("Primary on dark")}>Subscribe</Button> },
          ]}
        />
      </Section>
    </>
  ),
}

/** Text links and the theme toggle. Links have no pressed or disabled state. */
export const LinksAndToggles: Story = {
  name: "Links and toggles",
  // Links are not clicked here (that would leave the page); the theme toggle is clicked twice.
  play: async ({ canvasElement, step }) => {
    await playStates(canvasElement, step)
    await playThemeToggle(canvasElement.querySelector<HTMLElement>('[data-live="Theme toggle"]') ?? canvasElement, step)
  },
  render: () => {
    const cols = COLS.slice(0, 3)
    return (
      <Section
        title="Links and toggles"
        note="Links turn orange (or underline, for orange links) on hover; arrows move 2 px right. Links have no pressed or disabled state."
      >
        <Grid
          cols={cols}
          rows={[
            { name: "Brand link", render: () => <TextLink href="/blog">All articles</TextLink> },
            { name: "Text link", render: () => <TextLink href="/blog" tone="fg" icon="arrow">Latest Articles</TextLink> },
            { name: "Theme toggle", render: () => <ThemeToggle /> },
          ]}
        />
      </Section>
    )
  },
}

/** Text fields: hover turns the border orange (purple on Pulse), focus adds a 2 px ring (orange, or purple on Pulse). */
export const Fields: Story = {
  play: async ({ canvasElement, step }) => {
    await playStates(canvasElement, step)
    await step("Type in the field", async () => {
      const input = within(canvasElement).getAllByPlaceholderText("you@company.com")[0]
      await userEvent.type(input, "reader@fost.io")
      await expect(input).toHaveValue("reader@fost.io")
    })
  },
  render: () => {
    const cols = [COLS[0], COLS[1], COLS[2], COLS[4]]
    return (
      <Section
        title="Text fields"
        note="Hover turns the border orange (purple on Pulse), never black. Focus (mouse or keyboard) adds a 2 px ring: orange, or purple on Pulse. Disabled is 50 % opacity."
      >
        <Grid
          cols={cols}
          cellClass="w-64"
          rows={[
            {
              name: "Default",
              render: (c) => <TextField label="Email" hideLabel placeholder="you@company.com" disabled={c.disabled} />,
            },
            {
              name: "Pulse",
              render: (c) => (
                <TextField label="Question" hideLabel accent="pulse" placeholder="Ask FOST Pulse" disabled={c.disabled} />
              ),
            },
          ]}
        />
      </Section>
    )
  },
}

const article = toArticleSummary(fixtures.posts[0])
const video = toVideo(fixtures.videos[0])
const event = toEvent(fixtures.events[0], "2026-12-04")

/** Cards: the whole card is one link. Hover and keyboard focus look the same: deeper shadow and orange title. No outline. */
export const Cards: Story = {
  // Cards are links, so the demo shows hover and keyboard focus without opening them.
  play: async ({ canvasElement, step }) => playStates(canvasElement, step),
  render: () => {
    const cols = COLS.slice(0, 3)
    return (
      <Section
        title="Cards"
        note="The whole card is one link. Hover: deeper shadow, image zooms 3 %, title turns orange. Keyboard focus: deeper shadow and orange title, no outline. Ads have no hover effect (the partner's artwork stays untouched); keyboard focus deepens their shadow."
      >
        <Grid
          cols={cols}
          cellClass="w-72 align-top"
          rows={[
            { name: "Article", render: () => <ArticleCard article={article} /> },
            { name: "Video", render: () => <VideoCard video={video} /> },
            { name: "Event", render: () => <EventCard event={event} /> },
          ]}
        />
      </Section>
    )
  },
}
