"use client"

import * as React from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { originFromLandedBox, applyOrigin } from "@/lib/craft"
import { cn } from "@/lib/utils"

type OriginAwareMenuProps = {
  trigger: React.ReactElement
  items?: { label: string; destructive?: boolean }[]
  onOrigin?: (label: string) => void
  align?: "start" | "end"
}

const DEFAULT_ITEMS = [
  { label: "Rename" },
  { label: "Duplicate" },
  { label: "Move to…" },
  { label: "Delete", destructive: true },
]

function OriginAwareMenu({
  trigger,
  items = DEFAULT_ITEMS,
  onOrigin,
  align = "end",
}: OriginAwareMenuProps) {
  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)

  const syncOrigin = React.useCallback(() => {
    const triggerEl = triggerRef.current
    const contentEl = contentRef.current
    if (!triggerEl || !contentEl) return
    const origin = originFromLandedBox(
      triggerEl.getBoundingClientRect(),
      contentEl.getBoundingClientRect()
    )
    applyOrigin(contentEl, origin)
    onOrigin?.(origin.label)
  }, [onOrigin])

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (!open) return
        syncOrigin()
        requestAnimationFrame(syncOrigin)
      }}
    >
      <DropdownMenuTrigger
        render={React.cloneElement(trigger, {
          ref: (node: HTMLElement | null) => {
            triggerRef.current = node
          },
        } as never)}
      />
      <DropdownMenuContent
        ref={contentRef as never}
        align={align}
        className={cn(
          "tasteful-origin-menu min-w-40 origin-[var(--ox,100%)_var(--oy,0%)]"
        )}
      >
        <DropdownMenuGroup>
          {items.map((item) => (
            <DropdownMenuItem
              key={item.label}
              variant={item.destructive ? "destructive" : "default"}
            >
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { OriginAwareMenu }
