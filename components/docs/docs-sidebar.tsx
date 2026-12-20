"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { COMPONENTS, SURFACES, componentsBySurface } from "@/lib/catalog"
import { cn } from "@/lib/utils"

const AGENT_LINKS = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/skills/SKILL.md", label: "SKILL.md" },
  { href: "/r/registry.json", label: "Registry JSON" },
] as const

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-6 text-sm">
      <div>
        <Link
          href="/components"
          onClick={onNavigate}
          className={cn(
            "block rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
            pathname === "/components" && "bg-muted font-medium text-foreground"
          )}
        >
          Overview
        </Link>
      </div>
      {SURFACES.map((surface) => (
        <div key={surface.id}>
          <p className="mb-1.5 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {surface.title}
          </p>
          <ul className="flex flex-col gap-0.5">
            {componentsBySurface(surface.id).map((item) => {
              const href = `/components/${item.slug}`
              const active = pathname === href
              return (
                <li key={item.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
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
      <div className="border-t pt-4">
        <p className="mb-1.5 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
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

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls="docs-sidebar"
          onClick={() => setMenuPath(open ? null : pathname)}
        >
          {open ? <XIcon /> : <MenuIcon />}
          {current ? current.navLabel : "Components"}
        </Button>
      </div>
      {open ? (
        <div
          id="docs-sidebar"
          className="mb-6 rounded-2xl border bg-card p-3 lg:hidden"
        >
          <SidebarNav onNavigate={() => setMenuPath(null)} />
        </div>
      ) : null}
      <aside className="sticky top-20 hidden h-[calc(100svh-6rem)] w-56 shrink-0 overflow-y-auto pr-4 lg:block">
        <SidebarNav />
      </aside>
    </>
  )
}

export { DocsSidebar }
