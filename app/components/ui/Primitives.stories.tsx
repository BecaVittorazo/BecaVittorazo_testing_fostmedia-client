import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { FiMoon, FiArrowRight } from "react-icons/fi"
import {
  Avatar,
  Button,
  ButtonLink,
  SectionLabel,
  Skeleton,
  Spinner,
  StateMessage,
  Tag,
  TagList,
  TextField,
  TextLink,
} from "."

const meta = {
  title: "Library/Primitives",
  parameters: { layout: "padded" },
} satisfies Meta
export default meta
type Story = StoryObj

const Row = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <div className={`flex flex-wrap items-center gap-4 rounded-card p-6 ${dark ? "bg-ink" : "bg-canvas"}`}>{children}</div>
)
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-2 mt-6 text-overline font-semibold uppercase text-fg-muted first:mt-0">{children}</p>
)

/** Six variants, three sizes, pill or rounded. Use `Button` for actions and `ButtonLink` for navigation. */
export const Buttons: Story = {
  render: () => (
    <div>
      <Label>Variants</Label>
      <Row>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="inverse">Inverse</Button>
      </Row>
      <Row dark>
        <Button variant="onDark">On dark</Button>
        <Button variant="primary">Primary on dark</Button>
      </Row>
      <Label>Sizes</Label>
      <Row>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="sm" shape="rounded" variant="secondary">
          Navbar style
        </Button>
        <Button iconOnly variant="ghost" aria-label="Switch to dark mode" shape="rounded">
          <FiMoon aria-hidden="true" />
        </Button>
      </Row>
      <Label>States</Label>
      <Row>
        <Button disabled>Disabled</Button>
        <Button>
          Subscribing…
        </Button>
        <Button fullWidth variant="outline">
          Full width
        </Button>
      </Row>
      <Label>Links styled as buttons</Label>
      <Row>
        <ButtonLink href="/blog">Internal link</ButtonLink>
        <ButtonLink href="https://joinfost.io/events/" variant="secondary">
          External link <FiArrowRight aria-hidden="true" />
        </ButtonLink>
      </Row>
    </div>
  ),
}

export const TextLinks: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <TextLink href="/blog" icon="arrow">
        See all articles
      </TextLink>
      <TextLink href="https://joinfost.io/sponsors/" icon="arrow">
        Find out more about being a sponsor
      </TextLink>
      <TextLink href="/blog" tone="fg">
        ← Back to Blog
      </TextLink>
      <div className="bg-ink p-4">
        <TextLink href="/blog" tone="onDark" icon="arrow">
          On dark backgrounds
        </TextLink>
      </div>
    </div>
  ),
}

/** Categories share one tag colour today (all were #FFB869 in the CMS colour map). */
export const Tags: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Tag>Digital Resilience</Tag>
        <Tag tone="brand">Report</Tag>
        <Tag tone="industry">Industry trend</Tag>
        <Tag tone="neutral">Neutral</Tag>
        <span className="rounded bg-ink p-1">
          <Tag tone="onDark">On dark</Tag>
        </span>
      </div>
      <TagList tags={["API Strategy & Practice", "MCP & Context", "Hidden third tag"]} />
      <Tag>Open Technologies &amp; Open Digital Ecosystems</Tag>
    </div>
  ),
}

/** The pill that opens every section. Replaces seven local copies of `sectionBadge`. */
export const SectionLabels: Story = {
  render: () => {
    const all: [string, string][] = [
      ["The Big Stories", "/big-stories-icon.svg"],
      ["Latest Articles", "/latest-articles-icon.svg"],
      ["Videos & Podcasts", "/podcasts-icon.svg"],
      ["In-person at FOST", "/community-icon.svg"],
      ["Resources", "/resources-icon.svg"],
      ["Industry Trends", "/industry-trends-icon.svg"],
      ["Related articles", "/related-icon.svg"],
    ]
    return (
      <div className="flex flex-col gap-block">
        <div>
          <p className="mb-stack text-overline font-semibold uppercase text-fg-muted">On the page (switches with the theme)</p>
          <div className="flex flex-wrap gap-stack">
            {all.map(([l, i]) => (
              <SectionLabel key={l} label={l} icon={i} />
            ))}
          </div>
        </div>
        <div className="rounded-card bg-ink-deep p-card">
          <p className="mb-stack text-overline font-semibold uppercase text-on-ink-muted">On dark sections (always white)</p>
          <div className="flex flex-wrap gap-stack">
            {all.map(([l, i]) => (
              <SectionLabel key={l} label={l} icon={i} tone="onDark" />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-stack text-overline font-semibold uppercase text-fg-muted">Brand (article sidebar)</p>
          <div className="flex flex-wrap gap-stack">
            <SectionLabel label="Explore this article" icon="/explore-article-icon.svg" tone="brand" />
            <SectionLabel label="Share this article" icon="/share-icon.svg" tone="brand" />
          </div>
        </div>
      </div>
    )
  },
}

export const Avatars: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar src="cms/avatar-mark.jpg" name="Mark Boyd" size="lg" />
      <Avatar src="cms/avatar-kseniia.jpg" name="Kseniia Ilchenko" />
      <Avatar name="Su Jella" />
      <Avatar name="" size="sm" />
    </div>
  ),
}

/** Loading, empty and error states. Error and empty are readable in both themes (they were white-on-white before). */
export const Feedback: Story = {
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex items-center gap-4 rounded-card bg-surface p-6">
        <Spinner />
        <span className="text-fg-muted">Spinner</span>
      </div>
      <div className="flex flex-col gap-2 rounded-card bg-surface p-6">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
      </div>
      <StateMessage kind="empty" title="No articles in Voice AI yet" />
      <StateMessage kind="error" title="We couldn't load this section" action={<Button size="sm" variant="outline">Try again</Button>}>
        Please refresh the page or try again in a few minutes.
      </StateMessage>
    </div>
  ),
}

export const TextFields: Story = {
  render: () => (
    <div className="grid max-w-xl gap-6">
      <TextField label="Email address" type="email" placeholder="Your email address" />
      <TextField label="Disabled" disabled placeholder="Can't type here" />
      <div className="rounded-card bg-ink p-6">
        <TextField label="On dark (footer)" tone="dark" placeholder="Your email address" />
      </div>
    </div>
  ),
}
