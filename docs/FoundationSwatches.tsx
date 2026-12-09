/** Helpers for the Foundations docs pages: they read the live token values. */
import { useEffect, useState } from "react"

const read = (name: string) =>
  typeof window === "undefined" ? "" : getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export function Swatches({ tokens }: { tokens: [string, string][] }) {
  const [, tick] = useState(0)
  useEffect(() => {
    const mo = new MutationObserver(() => tick((n) => n + 1))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    return () => mo.disconnect()
  }, [])
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16, margin: "16px 0 32px" }}>
      {tokens.map(([cls, use]) => {
        const v = read(`--color-${cls}`) || read(`--fb-${cls}`)
        return (
          <div key={cls} style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", fontFamily: "Outfit, sans-serif" }}>
            <div style={{ height: 72, background: `var(--color-${cls})` }} />
            <div style={{ padding: "10px 12px", fontSize: 13, lineHeight: 1.4 }}>
              <strong>{cls}</strong>
              <br />
              <code style={{ fontSize: 12 }}>{v}</code>
              <br />
              <span style={{ color: "#6b7280" }}>{use}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

const px = (rem: string) => (rem.endsWith("rem") ? `${Math.round(parseFloat(rem) * 16)}px` : rem)

/** Each text style with its live size and line height read from the tokens. */
export function TypeScale({ rows }: { rows: [string, string, string, string][] }) {
  return (
    <div style={{ margin: "16px 0 32px" }}>
      {rows.map(([cls, use, weight, sample]) => {
        const name = cls.replace("text-", "")
        const size = read(`--text-${name}`)
        const lh = read(`--text-${name}--line-height`)
        return (
          <div key={cls} style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16, alignItems: "baseline", padding: "14px 0", borderTop: "1px solid #eee" }}>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 13, lineHeight: 1.5 }}>
              <code>{cls}</code> · {px(size)} / {lh}
              <br />
              <span style={{ color: "#6b7280" }}>{use} · {weight}</span>
            </div>
            <div className={`${cls} ${weight === "bold" ? "font-bold" : weight === "semibold" ? "font-semibold" : weight === "medium" ? "font-medium" : ""} text-fg`} style={{ maxWidth: 560 }}>
              {sample}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Spacing tokens drawn to scale. */
export function SpacingScale({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ margin: "16px 0 32px", fontFamily: "Outfit, sans-serif", fontSize: 13 }}>
      {rows.map(([name, use]) => {
        const v = read(`--spacing-${name}`)
        return (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "220px 90px 1fr", gap: 16, alignItems: "center", padding: "10px 0", borderTop: "1px solid #eee" }}>
            <span>
              <code>{name}</code> · {px(v)}
            </span>
            <span style={{ display: "block", height: 16, width: `var(--spacing-${name})`, background: "var(--color-brand)", borderRadius: 3 }} />
            <span style={{ color: "#6b7280" }}>{use}</span>
          </div>
        )
      })}
    </div>
  )
}
