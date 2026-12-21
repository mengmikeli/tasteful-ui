"use client"

import * as React from "react"

import {
  LiquidFilter,
  LiquidFilterGroup,
  LiquidTab,
  LiquidTabs,
} from "@tasteful-ui/react"

import { Phase1Workbench } from "@/components/showcase/phase1-workbench"

const TABS = [
  { value: "reports", label: "Reports" },
  { value: "library", label: "Library" },
  { value: "liked", label: "Liked" },
] as const

const FILTERS = [
  { value: "all", label: "All" },
  { value: "type", label: "Type" },
  { value: "motion", label: "Motion" },
] as const

function TastefulLiquid({ refraction }: { refraction: boolean }) {
  const [tab, setTab] = React.useState("reports")
  const [filter, setFilter] = React.useState("all")

  return (
    <div className="flex flex-col gap-5">
      <LiquidTabs
        value={tab}
        onValueChange={setTab}
        refraction={refraction}
        aria-label="Digest"
      >
        {TABS.map((item) => (
          <LiquidTab key={item.value} value={item.value}>
            {item.label}
          </LiquidTab>
        ))}
      </LiquidTabs>
      <p className="text-sm" style={{ color: "var(--tasteful-text-muted)" }}>
        Active tab: {tab}. Use Left / Right / Home / End.
      </p>
      <LiquidFilterGroup
        value={filter}
        onValueChange={setFilter}
        refraction={refraction}
        aria-label="Section"
      >
        {FILTERS.map((item) => (
          <LiquidFilter key={item.value} value={item.value}>
            {item.label}
          </LiquidFilter>
        ))}
      </LiquidFilterGroup>
    </div>
  )
}

function StockLiquid() {
  const [tab, setTab] = React.useState("reports")
  const [filter, setFilter] = React.useState("all")

  return (
    <div className="flex flex-col gap-5">
      <div className="tasteful-stock-tabs" role="tablist" aria-label="Digest">
        {TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={tab === item.value}
            onClick={() => setTab(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="text-sm" style={{ color: "var(--tasteful-text-muted)" }}>
        Active tab: {tab}. Instant switch, no spring pill.
      </p>
      <div className="tasteful-stock-filters" role="group" aria-label="Section">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function LiquidTabsDemo() {
  return (
    <Phase1Workbench
      refractionToggle
      renderTasteful={({ refraction }) => (
        <TastefulLiquid refraction={refraction} />
      )}
      renderStock={() => <StockLiquid />}
    />
  )
}

export { LiquidTabsDemo }
