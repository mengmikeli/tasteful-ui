"use client"

import * as React from "react"
import { MoreHorizontalIcon } from "lucide-react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { applyOrigin, originFromLandedBox } from "@/lib/craft"

const ROWS = [
  "Overview",
  "Activity",
  "Members",
  "Permissions",
  "Integrations",
  "Webhooks",
  "Audit log",
  "Billing",
]

function RowMenu({
  name,
  mode,
  onOrigin,
}: {
  name: string
  mode: "stock" | "tasteful"
  onOrigin: (label: string) => void
}) {
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)

  const sync = React.useCallback(() => {
    const trigger = triggerRef.current
    const content = contentRef.current
    if (!trigger || !content) return
    if (mode === "stock") {
      content.style.transformOrigin = "top right"
      onOrigin("top right")
      return
    }
    const origin = originFromLandedBox(
      trigger.getBoundingClientRect(),
      content.getBoundingClientRect()
    )
    applyOrigin(content, origin)
    onOrigin(origin.label)
  }, [mode, onOrigin])

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (!open) return
        sync()
        requestAnimationFrame(sync)
      }}
    >
      <DropdownMenuTrigger
        render={
          <Button
            ref={triggerRef}
            variant="ghost"
            size="icon-sm"
            shape={mode === "tasteful" ? "pill" : "default"}
            aria-label={`Actions for ${name}`}
          />
        }
      >
        <MoreHorizontalIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        ref={contentRef}
        align="end"
        className={
          mode === "stock"
            ? "min-w-40 origin-top-right"
            : "min-w-40 origin-[var(--ox,100%)_var(--oy,0%)]"
        }
      >
        <DropdownMenuGroup>
          <DropdownMenuItem>Rename</DropdownMenuItem>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuItem>Move to…</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function MenuList({
  mode,
  onOrigin,
}: {
  mode: "stock" | "tasteful"
  onOrigin: (label: string) => void
}) {
  return (
    <div className="h-64 overflow-y-auto rounded-xl border">
      {ROWS.map((name) => (
        <div
          key={name}
          className="flex items-center justify-between border-b px-3 py-2 last:border-b-0"
        >
          <span>{name}</span>
          <RowMenu name={name} mode={mode} onOrigin={onOrigin} />
        </div>
      ))}
    </div>
  )
}

function PopoverDemo() {
  const [stockOrigin, setStockOrigin] = React.useState("—")
  const [tastefulOrigin, setTastefulOrigin] = React.useState("—")

  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="origin stays top right">
          <MenuList mode="stock" onOrigin={setStockOrigin} />
          <p className="mt-3 text-xs text-muted-foreground">
            origin: {stockOrigin}
          </p>
        </Panel>
        <Panel label="Tasteful" hint="origin follows the landed box">
          <MenuList mode="tasteful" onOrigin={setTastefulOrigin} />
          <p className="mt-3 text-xs text-muted-foreground">
            origin: {tastefulOrigin}
          </p>
        </Panel>
      </CompareGrid>
      <AgentInspector
        craftState={{
          stockOrigin,
          tastefulOrigin,
        }}
      />
    </>
  )
}

export { PopoverDemo }
