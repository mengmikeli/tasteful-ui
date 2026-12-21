"use client"

import { Glass, StatWell, SurfaceCard, Well, WellRow } from "@tasteful-ui/react"

import { DemoStages } from "@/components/showcase/demo-stage"

function GlassSurfacesPlayground() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Glass tier={1} className="p-4">
        <p className="text-sm font-medium">Tier 1 frost</p>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--tasteful-text-muted)" }}
        >
          Soft blur over the stage wash.
        </p>
      </Glass>
      <Glass tier={2} className="p-4">
        <p className="text-sm font-medium">Tier 2 rim</p>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--tasteful-text-muted)" }}
        >
          Hairline specular and ambient lift.
        </p>
      </Glass>
      <Glass tier={3} className="p-4">
        <p className="text-sm font-medium">Tier 3 chrome</p>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--tasteful-text-muted)" }}
        >
          Deeper frost for floating chrome.
        </p>
      </Glass>
      <SurfaceCard>
        <p className="mb-3 text-sm">Surface card, no blur</p>
        <Well>
          <WellRow>Hover plate row</WellRow>
          <WellRow>Second row, no divider</WellRow>
        </Well>
      </SurfaceCard>
      <StatWell
        stats={[
          { label: "Reports", value: 24 },
          { label: "Liked", value: 8 },
        ]}
      />
    </div>
  )
}

function GlassSurfacesDemo() {
  return <DemoStages render={() => <GlassSurfacesPlayground />} />
}

export { GlassSurfacesDemo }
