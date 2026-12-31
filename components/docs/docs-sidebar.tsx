"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  COMPONENTS,
  componentsBySurface,
  populatedSurfaces,
} from "@/lib/catalog"
import { cn } from "@/lib/utils"

const AGENT_LINKS = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/skills/SKILL.md", label: "SKILL.md" },
  { href: "/skills/tasteful-review.md", label: "Review skill" },
  { href: "/skills/learn-tasteful.md", label: "Learn taste" },
  { href: "/r/registry.json", label: "Registry JSON" },
] as const

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const activeRef = React.useRef<HTMLAnchorElement | null>(null)

  React.useEffect(() => {
    const link = activeRef.current
    const scroller =
      link?.closest("aside") ?? link?.closest("#docs-sidebar") ?? null
    if (!link || !(scroller instanceof HTMLElement)) return
    const linkBox = link.getBoundingClientRect()
    const box = scroller.getBoundingClientRect()
    if (linkBox.bottom > box.bottom - 12) {
      scroller.scrollTop += linkBox.bottom - box.bottom + 16
    } else if (linkBox.top < box.top + 12) {
      scroller.scrollTop -= box.top - linkBox.top + 16
    }
  }, [pathname])

  return (
    <nav className="flex flex-col gap-4 text-sm">
      <div>
        <Link
          href="/components"
          onClick={onNavigate}
          aria-current={pathname === "/components" ? "page" : undefined}
          className={cn(
            "block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
            pathname === "/components" && "bg-muted font-medium text-foreground"
          )}
        >
          Overview
        </Link>
      </div>
      {populatedSurfaces().map((surface) => (
        <div key={surface.id}>
          <p className="mb-1 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {surface.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {componentsBySurface(surface.id).map((item) => {
              const href = `/components/${item.slug}`
              const active = pathname === href
              return (
                <li key={item.slug}>
                  <Link
                    ref={active ? activeRef : undefined}
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
                      active && "bg-muted font-medium text-foreground"
                    )}
                  >
                    {item.navLabel}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <div className="border-t pt-3">
        <p className="mb-1 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Agent & Docs
        </p>
        <ul className="flex flex-col gap-0.5">
          {AGENT_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onNavigate}
                className="block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

function DocsSidebar() {
  const pathname = usePathname()
  const [menuPath, setMenuPath] = React.useState<string | null>(null)
  const open = menuPath === pathname
  const current = COMPONENTS.find(
    (item) => pathname === `/components/${item.slug}`
  )

  React.useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuPath(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          shape="pill"
          className="h-8"
          aria-expanded={open}
          aria-controls="docs-sidebar"
          onClick={() => setMenuPath(open ? null : pathname)}
        >
          {open ? <XIcon /> : <MenuIcon />}
          {current ? current.navLabel : "Components"}
        </Button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close components menu"
            className="absolute inset-0 bg-black/20 dark:bg-black/50"
            onClick={() => setMenuPath(null)}
          />
          <div
            id="docs-sidebar"
            className="absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col overflow-y-auto border-r bg-background p-4 shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium">Components</p>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                shape="pill"
                aria-label="Close components menu"
                onClick={() => setMenuPath(null)}
              >
                <XIcon />
              </Button>
            </div>
            <SidebarNav onNavigate={() => setMenuPath(null)} />
          </div>
        </div>
      ) : null}
      <aside className="sticky top-20 hidden max-h-[calc(100svh-5.5rem)] w-56 shrink-0 overflow-y-auto overscroll-contain pr-4 pb-6 lg:block">
        <SidebarNav />
      </aside>
    </>
  )
}

export { DocsSidebar }
