import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AskAssistant } from "@/app/components/sections/AskAssistant"
import { SAMPLE_QUOTES, sampleAction } from "../fixtures/pulse"
import { playAskPulse } from "../plays"
import { Site, pageParams } from "./site"

const meta = { title: "Website/Pulse" } satisfies Meta
export default meta

const pulseProps = {
  mode: "quotes" as const,
  accent: "pulse" as const,
  title: "Ask the conference anything",
  intro:
    "An AI assistant trained on every talk, transcript and session across all FOST events. Every answer cites its source.",
  action: sampleAction,
}

/** Ask anything: after the loading state, the preview shows the sample answers. Interactions tab: types a question and asks it. */
export const Page: StoryObj = {
  parameters: pageParams(
    "/pulse",
    "Pulse in its purple accent. Ask any question: the preview plays back real answers captured from the live search (the live API needs a server-side key).",
  ),
  render: () => (
    <Site>
      <AskAssistant {...pulseProps} />
    </Site>
  ),
  play: ({ canvasElement, step }) => playAskPulse(canvasElement, step),
}

/** Results shown straight away: quote cards and the PDF download. */
export const WithResults: StoryObj = {
  name: "With results",
  parameters: pageParams("/pulse", "Pulse with real answers for “MCP best practices”."),
  render: () => (
    <Site>
      <AskAssistant
        {...pulseProps}
        initialState={{ query: "MCP best practices", results: { answer: SAMPLE_QUOTES } }}
      />
    </Site>
  ),
}
