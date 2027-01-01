"use client"

import {
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  AlignLeftIcon,
} from "lucide-react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import {
  HoverCard as StockHoverCard,
  HoverCardContent as StockHoverCardContent,
  HoverCardTrigger as StockHoverCardTrigger,
} from "@/components/ui/hover-card"
import { StockTooltip } from "@/components/showcase/stock-tooltip"
import { HoverCard, Tooltip, TooltipProvider } from "@tasteful-ui/react"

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
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label="Tasteful formatting"
        className="flex items-center gap-1 rounded-full border bg-card p-1"
      >
        {TOOLS.map((item) => (
          <Tooltip key={item.label}>
            <Tooltip.Trigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  shape="pill"
                  aria-label={item.label}
                />
              }
            >
              {item.icon}
            </Tooltip.Trigger>
            <Tooltip.Content>{item.label}</Tooltip.Content>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

function HoverTooltipDemo() {
  return (
    <>
      <CompareGrid>
        <Panel
          label="Stock"
          hint="gap drops hover, every tip waits"
          align="center"
        >
          <div className="flex flex-col items-start justify-center gap-8">
            <StockHoverCard>
              <StockHoverCardTrigger href="#preview">
                @hollis
              </StockHoverCardTrigger>
              <StockHoverCardContent>
                <p className="font-medium">Hollis Grant</p>
                <p className="text-muted-foreground">
                  Design engineer. Move toward this card across the gap.
                </p>
              </StockHoverCardContent>
            </StockHoverCard>
            <StockToolbar />
          </div>
        </Panel>
        <Panel
          label="Tasteful"
          hint="safe bridge, first delay only"
          align="center"
        >
          <div className="flex flex-col items-start justify-center gap-8">
            <HoverCard safeBridge>
              <HoverCard.Trigger href="#preview">@hollis</HoverCard.Trigger>
              <HoverCard.Content>
                <p className="font-medium">Hollis Grant</p>
                <p className="text-muted-foreground">
                  Design engineer. The invisible bridge keeps the card open.
                </p>
              </HoverCard.Content>
            </HoverCard>
            <TastefulToolbar />
          </div>
        </Panel>
      </CompareGrid>
      <CompareNote>
        ui-sdk tooltips already hand off instantly after the first open. The
        stock toolbar uses a custom delay on every button so the difference is
        visible.
      </CompareNote>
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
