"use client"
import Link from "next/link"
import { asset } from "@/lib/asset"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { FiMenu, FiX } from "react-icons/fi"
import ThemeToggle from "./ThemeToggle"
import { ButtonLink, Button, cn, isExternal } from "./ui"
import { EVENTS_URL, SPONSOR_DECK_URL, mainNav } from "./layout/navigation"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() ?? "/"
  const isPulse = pathname.startsWith("/pulse")
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu whenever the page changes (it used to stay open).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const isActive = (href: string) => !isExternal(href) && pathname.startsWith(href)
  const logo = isPulse
    ? { light: "/pulse-logo.svg", dark: "/pulse-logo-dark.svg", alt: "FOSTPulse home" }
    : { light: "/fostBeatLogo.svg", dark: "/fostBeatLogo-dark.svg", alt: "FOSTBeat home" }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85 dark:bg-canvas-muted/95 dark:supports-[backdrop-filter]:bg-canvas-muted/85">
      <nav aria-label="Main" className="container-page flex flex-wrap items-center justify-between gap-stack py-stack">
        <Link href="/" className="focus-ring rounded-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(logo.light)} alt={logo.alt} className="h-11 dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(logo.dark)} alt={logo.alt} className="hidden h-11 dark:block" />
        </Link>

        <div className="flex items-center gap-inline lg:order-2">
          <ThemeToggle />
          <div className="hidden items-center gap-inline sm:flex">
            <ButtonLink href={SPONSOR_DECK_URL} variant="secondary" size="sm" shape="rounded">
              Sponsor
            </ButtonLink>
            <ButtonLink href={EVENTS_URL} variant="primary" size="sm" shape="rounded">
              Events
            </ButtonLink>
          </div>
          <Button
            ref={toggleRef}
            variant="ghost"
            size="sm"
            shape="rounded"
            iconOnly
            className="lg:hidden"
            aria-controls="main-menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX aria-hidden="true" className="h-6 w-6" /> : <FiMenu aria-hidden="true" className="h-6 w-6" />}
          </Button>
        </div>

        <ul
          id="main-menu"
          className={cn(
            "w-full flex-col border-t border-border pt-stack lg:order-1 lg:flex lg:w-auto lg:flex-row lg:gap-card lg:border-0 lg:pt-0",
            open ? "flex" : "hidden",
          )}
        >
          {mainNav.map((item) => {
            const external = isExternal(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cn(
                    "focus-ring block rounded-control px-3 py-2.5 font-medium text-fg transition-colors hover:bg-surface-muted hover:text-brand lg:px-0 lg:py-1 lg:hover:bg-transparent",
                    "aria-[current=page]:text-brand-text",
                  )}
                >
                  {item.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </Link>
              </li>
            )
          })}
          <li className="mt-inline flex gap-inline sm:hidden">
            <ButtonLink href={SPONSOR_DECK_URL} variant="secondary" size="sm" shape="rounded">
              Sponsor
            </ButtonLink>
            <ButtonLink href={EVENTS_URL} variant="primary" size="sm" shape="rounded">
              Events
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
