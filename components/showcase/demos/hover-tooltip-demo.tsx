"use client"

import * as React from "react"
import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
} from "lucide-react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { StockTooltip } from "@/components/showcase/stock-tooltip"
import { SafeHoverCard } from "@/registry/tasteful/safe-hover-card"

const TOOLS = [
  { label: "Bold", icon: <BoldIcon /> },
  { label: "Italic", icon: <ItalicIcon /> },
  { label: "Underline", icon: <UnderlineIcon /> },
  { label: "Align left", icon: <AlignLeftIcon /> },
]

function StockToolbar() {
  return (
    <div
      role="toolbar"
      aria-label="Stock formatting"
      className="flex items-center gap-1 rounded-xl border bg-card p-1"
    >
      {TOOLS.map((item) => (
        <StockTooltip key={item.label} label={item.label}>
          <Button variant="ghost" size="icon" aria-label={item.label}>
            {item.icon}
          </Button>
        </StockTooltip>
      ))}
    </div>
  )
}

function TastefulToolbar() {
  return (
    <div
      role="toolbar"
      aria-label="Tasteful formatting"
      className="flex items-center gap-1 rounded-xl border bg-card p-1"
    >
      {TOOLS.map((item) => (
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

function HoverTooltipDemo() {
  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="gap drops hover, every tip waits">
          <div className="flex flex-1 flex-col items-start justify-center gap-8">
            <SafeHoverCard trigger="@hollis" safeBridge={false}>
              <p className="font-medium">Hollis Grant</p>
              <p className="text-muted-foreground">
                Design engineer. Move toward this card across the gap.
              </p>
            </SafeHoverCard>
            <StockToolbar />
          </div>
        </Panel>
        <Panel label="Tasteful" hint="safe bridge, first delay only">
          <div className="flex flex-1 flex-col items-start justify-center gap-8">
            <SafeHoverCard trigger="@hollis" safeBridge>
              <p className="font-medium">Hollis Grant</p>
              <p className="text-muted-foreground">
                Design engineer. The invisible bridge keeps the card open.
              </p>
            </SafeHoverCard>
            <TastefulToolbar />
          </div>
        </Panel>
      </CompareGrid>
      <p className="mt-3 text-xs text-muted-foreground">
        ui-sdk tooltips already hand off instantly after the first open. The
        stock toolbar uses a custom delay on every button so the difference is
        visible.
      </p>
      <AgentInspector
        craftState={{
          hoverCard: "safe-bridge",
          tooltip: "delay first, then instant",
        }}
      />
    </>
  )
}

export { HoverTooltipDemo }
