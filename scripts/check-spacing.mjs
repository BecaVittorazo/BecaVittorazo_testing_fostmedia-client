#!/usr/bin/env node
// Spacing rule check (see DESIGN.md › Spacing).
// Layout spacing must use the spacing tokens: inline, stack, card, grid, block,
// section-sm, section. Raw Tailwind numbers are allowed only:
//   • inside primitives in app/components/ui (control sizing: buttons, tags, inputs)
//   • for horizontal/vertical padding of a control (px-*, py-* up to 4 = 16px)
//   • for optical alignment of 2px or less (0, 0.5, px)
// Run: npm run check:spacing
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const ROOT = "app"
const SKIP = [/app\/components\/ui\//, /Webinars|webinars/, /\.stories\.tsx$/]
const ALLOWED_EXACT = new Set(["-mx-1"]) // Carousel: room for focus rings on the scroller edge
const RAW = /(?<![\w-])(?:(?:sm|md|lg|xl):)?(-?(?:p|pt|pb|pl|pr|px|py|m|mt|mb|ml|mr|mx|my|gap|gap-x|gap-y|space-x|space-y)-(\d+(?:\.\d+)?|\[[^\]]+\]))(?![\w-])/g

const files = []
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.(tsx|ts)$/.test(p) && !SKIP.some((r) => r.test(p))) files.push(p)
  }
}
walk(ROOT)

const problems = []
for (const file of files) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const m of line.matchAll(RAW)) {
      const [, cls, value] = m
      const prop = cls.replace(/^-/, "").split("-").slice(0, -1).join("-")
      const n = Number(value)
      if (ALLOWED_EXACT.has(cls)) continue
      if (n === 0 || n === 0.5) continue
      if ((prop === "px" || prop === "py") && n <= 4) continue
      problems.push(`${file}:${i + 1}  ${cls}`)
    }
  })
}

if (problems.length) {
  console.error(`Spacing: ${problems.length} raw value(s). Use a spacing token instead (DESIGN.md › Spacing):\n`)
  console.error(problems.map((p) => "  " + p).join("\n"))
  process.exit(1)
}
console.log(`Spacing: ${files.length} files checked, all spacing uses tokens.`)
