"use client"

import * as React from "react"

import {
  LiquidFilter,
  LiquidFilterGroup,
  LiquidTab,
  LiquidTabs,
} from "@tasteful-ui/react"

function LiquidTabsDemo() {
  const [tab, setTab] = React.useState("reports")
  const [filter, setFilter] = React.useState("all")

  return (
    <div
      data-tasteful-theme="ink"
      className="tasteful-ink flex flex-col gap-6 rounded-2xl p-6"
      style={{ background: "var(--tasteful-bg)", color: "var(--tasteful-text)" }}
    >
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

export { LiquidTabsDemo }
