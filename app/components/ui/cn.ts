import { extendTailwindMerge } from "tailwind-merge"

/**
 * Join class names and resolve Tailwind conflicts, so a `className` passed to
 * a component reliably overrides its defaults (e.g. "hidden sm:inline-flex"
 * on a Button). Knows the FOSTBeat token names from app/styles/tokens.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "h4", "body-lg", "body", "body-sm", "caption", "overline"],
      radius: ["control", "card", "panel"],
      shadow: ["card", "card-hover", "brand", "panel"],
    },
  },
})

export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "))
}
