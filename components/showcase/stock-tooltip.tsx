"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function StockTooltip({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const timer = React.useRef<number>(0)

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={() => {
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setOpen(true), 500)
      }}
      onPointerLeave={() => {
        window.clearTimeout(timer.current)
        setOpen(false)
      }}
    >
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-[calc(100%+6px)] left-1/2 z-10 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background",
          open ? "opacity-100" : "opacity-0"
        )}
      >
        {label}
      </span>
    </span>
  )
}

export { StockTooltip }
