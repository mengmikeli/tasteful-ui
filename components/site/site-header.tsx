"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ThemeToggle } from "@/components/showcase/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { GITHUB_URL } from "@/lib/catalog"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/components", label: "Components" },
  { href: "/#for-agents", label: "For Agents" },
  { href: GITHUB_URL, label: "GitHub", external: true },
] as const

function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="font-heading text-sm font-medium whitespace-nowrap">
            tasteful-ui
          </span>
          <Badge variant="secondary" className="max-sm:hidden">
            v0.2
          </Badge>
        </Link>
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-4">
          <nav className="flex items-center gap-x-2 text-xs text-muted-foreground sm:gap-x-4 sm:text-sm">
            {NAV.map((item) => {
              const active =
                !("external" in item) &&
                item.href === "/components" &&
                pathname.startsWith("/components")
              const className = cn(
                "whitespace-nowrap hover:text-foreground",
                active && "text-foreground"
              )
              if ("external" in item && item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={className}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                )
              }
              return (
                <Link key={item.href} href={item.href} className={className}>
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
