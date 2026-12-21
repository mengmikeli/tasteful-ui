"use client"

import * as React from "react"

import { Badge, Chip, SearchCapsule, StatWell } from "@tasteful-ui/react"

function ChromeDemo() {
  const [query, setQuery] = React.useState("")
  return (
    <div
      data-tasteful-theme="ink"
      className="tasteful-ink flex flex-col gap-4 rounded-2xl p-6"
      style={{ background: "var(--tasteful-bg)", color: "var(--tasteful-text)" }}
    >
      <SearchCapsule
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery("")}
        placeholder="Search"
      />
      <div className="flex flex-wrap gap-2">
        <Chip>Motion</Chip>
        <Chip>Glass</Chip>
        <Badge tone="new" />
      </div>
      <StatWell
        stats={[
          { label: "Pieces", value: 128 },
          { label: "Updated", value: "12" },
        ]}
      />
    </div>
  )
}

export { ChromeDemo }
