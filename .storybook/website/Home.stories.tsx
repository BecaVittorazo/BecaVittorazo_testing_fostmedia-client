import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import HomePage from "@/app/components/pages/HomePage"
import { Site, pageParams } from "./site"

const meta = { title: "Website/Home" } satisfies Meta
export default meta

/** The homepage with the new design system and a snapshot of real content. Internal links open the matching page. */
export const Page: StoryObj = {
  parameters: pageParams("/", "Homepage. Every section is now built from library components."),
  render: () => (
    <Site>
      <h1 className="sr-only">FOSTBeat - Tracking the Future of Software</h1>
      <HomePage />
    </Site>
  ),
}
