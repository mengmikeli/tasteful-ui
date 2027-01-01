"use client"

import * as React from "react"

import { Badge, Chip, SearchCapsule, StatWell } from "@tasteful-ui/react"

import { Phase1Workbench } from "@/components/showcase/phase1-workbench"

function TastefulChrome() {
  const [query, setQuery] = React.useState("")
  return (
    <div className="flex flex-col gap-4">
      <div className="flex min-h-8 items-center">
        <SearchCapsule
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search"
          shortcut="⌘K"
        />
      </div>
      <div className="flex min-h-8 flex-wrap items-center gap-2">
        <Chip>Motion</Chip>
        <Chip>Glass</Chip>
        <Badge tone="new" />
      </div>
      <div className="min-h-[4.5rem]">
        <StatWell
          stats={[
            { label: "Pieces", value: 128 },
            { label: "Updated", value: "12" },
          ]}
        />
      </div>
    </div>
  )
}

function StockChrome() {
  const [query, setQuery] = React.useState("")
  return (
    <div className="flex flex-col gap-4">
      <div className="flex min-h-8 items-center">
        <input
          className="tasteful-stock-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          aria-label="Search"
        />
      </div>
      <div className="flex min-h-8 flex-wrap items-center gap-2 text-xs">
        <span className="rounded border px-2 py-1">Motion</span>
        <span className="rounded border px-2 py-1">Glass</span>
        <span className="rounded border px-2 py-1">New</span>
      </div>
      <div className="flex min-h-[4.5rem] items-center gap-6 text-sm">
        <div>
          <div className="font-semibold">128</div>
          <div className="opacity-70">Pieces</div>
        </div>
        <div>
          <div className="font-semibold">12</div>
          <div className="opacity-70">Updated</div>
        </div>
      </div>
    </div>
  )
}

function ChromeDemo() {
  return (
    <Phase1Workbench
      stockHint="plain input, square chips"
      tastefulHint="capsule search, tabular stats"
      renderTasteful={() => <TastefulChrome />}
      renderStock={() => <StockChrome />}
    />
  )
}

export { ChromeDemo }
