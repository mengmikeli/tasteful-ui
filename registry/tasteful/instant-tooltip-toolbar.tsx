"use client"

import * as React from "react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"

type ToolbarItem = {
  label: string
  icon: React.ReactNode
}

type InstantTooltipToolbarProps = {
  items: ToolbarItem[]
}

function InstantTooltipToolbar({ items }: InstantTooltipToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className="flex items-center gap-1 rounded-xl border bg-card p-1"
    >
      {items.map((item) => (
        <Tooltip key={item.label} delay={500}>
          <TooltipTrigger
            render={
              <Button variant="ghost" size="icon" aria-label={item.label} />
            }
          >
            {item.icon}
          </TooltipTrigger>
          <TooltipContent>{item.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

export { InstantTooltipToolbar }
