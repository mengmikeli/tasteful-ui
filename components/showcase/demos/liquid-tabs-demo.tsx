"use client"

import * as React from "react"

import {
  LiquidFilter,
  LiquidFilterGroup,
  LiquidTab,
  LiquidTabs,
} from "@tasteful-ui/react"

import { DemoStages } from "@/components/showcase/demo-stage"

function LiquidTabsPlayground() {
  const [tab, setTab] = React.useState("reports")
  const [filter, setFilter] = React.useState("all")

  return (
    <div className="flex flex-col gap-5">
      <LiquidTabs value={tab} onValueChange={setTab} aria-label="Digest">
        <LiquidTab value="reports">Reports</LiquidTab>
        <LiquidTab value="library">Library</LiquidTab>
        <LiquidTab value="liked">Liked</LiquidTab>
      </LiquidTabs>
      <p className="text-sm" style={{ color: "var(--tasteful-text-muted)" }}>
        Active tab: {tab}. Use Left / Right / Home / End.
      </p>
      <LiquidFilterGroup
        value={filter}
        onValueChange={setFilter}
        aria-label="Section"
      >
        <LiquidFilter value="all">All</LiquidFilter>
        <LiquidFilter value="type">Type</LiquidFilter>
        <LiquidFilter value="motion">Motion</LiquidFilter>
      </LiquidFilterGroup>
    </div>
  )
}

function LiquidTabsDemo() {
  return <DemoStages render={() => <LiquidTabsPlayground />} />
}

export { LiquidTabsDemo }
