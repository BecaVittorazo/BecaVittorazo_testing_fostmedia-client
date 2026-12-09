/**
 * Storybook-only helper that shows hover, keyboard focus and pressed states
 * without a mouse. It copies every CSS rule that uses :hover, :focus-visible,
 * :focus or :active, so the same rule also applies inside a wrapper with the
 * matching class:
 *
 *   <ForceState state="hover"><Button>…</Button></ForceState>
 *
 * Nothing here ships with the site: it only runs in Storybook.
 */
import { useLayoutEffect, type ReactNode } from "react"

export type PseudoState = "hover" | "focus" | "active"

const MAP: Record<string, string> = {
  ":hover": ":is(:hover, .sb-force-hover *, .sb-force-hover)",
  ":focus-visible": ":is(:focus-visible, .sb-force-focus *, .sb-force-focus)",
  ":focus": ":is(:focus, .sb-force-focus *, .sb-force-focus)",
  ":active": ":is(:active, .sb-force-active *, .sb-force-active)",
}
const PATTERN = /:(hover|focus-visible|focus|active)(?![\w-])/g
const done = new WeakSet<CSSStyleSheet>()

function rewrite(selector: string) {
  return selector.replace(PATTERN, (m) => MAP[m])
}

function walk(list: CSSRuleList, parent: CSSStyleSheet | CSSGroupingRule) {
  // Walk backwards so inserted rules don't shift the indexes still to visit.
  for (let i = list.length - 1; i >= 0; i--) {
    const rule = list[i]
    if (rule instanceof CSSStyleRule) {
      PATTERN.lastIndex = 0
      if (PATTERN.test(rule.selectorText)) {
        const css = `${rewrite(rule.selectorText)} { ${rule.style.cssText} }`
        try {
          parent.insertRule(css, i + 1)
        } catch {
          /* selector the browser can't parse in :is() — skip it */
        }
      }
      if (rule.cssRules?.length) walk(rule.cssRules, rule as unknown as CSSGroupingRule)
    } else if ("cssRules" in rule && (rule as CSSGroupingRule).cssRules) {
      walk((rule as CSSGroupingRule).cssRules, rule as CSSGroupingRule)
    }
  }
}

export function installPseudoStates() {
  for (const sheet of Array.from(document.styleSheets)) {
    if (done.has(sheet)) continue
    try {
      walk(sheet.cssRules, sheet)
      done.add(sheet)
    } catch {
      /* cross-origin sheet (e.g. web fonts) — not ours to change */
    }
  }
}

/** Shows its children as if hovered, keyboard-focused or pressed. */
export function ForceState({ state, children }: { state?: PseudoState; children: ReactNode }) {
  useLayoutEffect(() => {
    installPseudoStates()
  }, [])
  return <div className={state ? `sb-force-${state} contents` : "contents"}>{children}</div>
}
