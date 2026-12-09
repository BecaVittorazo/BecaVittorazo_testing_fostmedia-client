import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { expect, fn, userEvent, within } from "storybook/test"
import { Button, Tag, TextField } from "."

/**
 * Playground: one live copy of each basic component that you change from the
 * **Controls** tab (variant, size, text, disabled…), with every click or keystroke
 * logged in the **Actions** tab. The **Interactions** tab replays a short demo.
 */
const meta = {
  title: "Library/Playground",
  parameters: { layout: "centered" },
} satisfies Meta
export default meta

/** Button: pick the variant, size, shape and text in Controls; clicks appear in Actions. */
export const ButtonPlayground: StoryObj<typeof Button> = {
  name: "Button",
  render: (args) => <Button {...args} />,
  args: {
    children: "Subscribe",
    variant: "primary",
    size: "md",
    shape: "pill",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "outline", "ghost", "inverse", "onDark", "social", "pulse"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    shape: { control: "inline-radio", options: ["pill", "rounded"] },
    children: { control: "text", name: "label" },
  },
  play: async ({ args, canvasElement, step }) => {
    const button = within(canvasElement).getByRole("button")
    await step("Click the button (logged in Actions)", async () => {
      await userEvent.click(button)
      if (args.disabled) await expect(args.onClick).not.toHaveBeenCalled()
      else await expect(args.onClick).toHaveBeenCalledTimes(1)
    })
    await step("Reach it with the keyboard (Tab) and press Enter", async () => {
      button.blur()
      await userEvent.tab()
      if (!args.disabled) {
        await expect(button).toHaveFocus()
        await userEvent.keyboard("{Enter}")
        await expect(args.onClick).toHaveBeenCalledTimes(2)
      }
    })
  },
}

/** Text field: change tone, accent, placeholder and disabled in Controls; typing appears in Actions. */
export const TextFieldPlayground: StoryObj<typeof TextField> = {
  name: "Text field",
  render: (args) => (
    <div className="w-80">
      <TextField {...args} />
    </div>
  ),
  args: {
    label: "Email address",
    hideLabel: false,
    placeholder: "you@company.com",
    tone: "light",
    accent: "brand",
    disabled: false,
    onChange: fn(),
    onFocus: fn(),
  },
  argTypes: {
    tone: { control: "inline-radio", options: ["light", "dark", "onBrand"] },
    accent: { control: "inline-radio", options: ["brand", "pulse"] },
  },
  play: async ({ args, canvasElement, step }) => {
    const input = within(canvasElement).getByRole("textbox")
    if (args.disabled) return
    await step("Click in the field (focus ring appears, logged in Actions)", async () => {
      await userEvent.click(input)
      await expect(args.onFocus).toHaveBeenCalled()
    })
    await step("Type an address (each change logged in Actions)", async () => {
      await userEvent.type(input, "reader@fost.io")
      await expect(input).toHaveValue("reader@fost.io")
      await expect(args.onChange).toHaveBeenCalled()
    })
  },
}

/** Tag: change the text and tone in Controls. Tags are not interactive. */
export const TagPlayground: StoryObj<typeof Tag> = {
  name: "Tag",
  render: (args) => <Tag {...args} />,
  args: { children: "Generative AI & LLM", tone: "category" },
  argTypes: {
    tone: { control: "inline-radio", options: ["category", "brand", "industry", "neutral", "onDark"] },
    children: { control: "text", name: "text" },
  },
}
