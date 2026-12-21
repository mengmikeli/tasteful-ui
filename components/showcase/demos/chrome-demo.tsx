"use client"

import * as React from "react"

import { Badge, Chip, SearchCapsule, StatWell } from "@tasteful-ui/react"

import { DemoStages } from "@/components/showcase/demo-stage"

function ChromePlayground() {
  const [query, setQuery] = React.useState("")
  return (
    <div className="flex flex-col gap-4">
      <SearchCapsule
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery("")}
        placeholder="Search"
        shortcut="⌘K"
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

function ChromeDemo() {
  return <DemoStages render={() => <ChromePlayground />} />
}

export { ChromeDemo }
