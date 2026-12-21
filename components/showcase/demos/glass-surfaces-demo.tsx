"use client"

import { Glass, StatWell, SurfaceCard, Well, WellRow } from "@tasteful-ui/react"

function GlassSurfacesDemo() {
  return (
    <div
      data-tasteful-theme="ink"
      className="tasteful-ink grid gap-4 rounded-2xl p-6 md:grid-cols-2"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #3f3f46, transparent 40%), var(--tasteful-bg)",
      }}
    >
      <Glass tier={1} className="p-4">
        Tier 1 frost
      </Glass>
      <Glass tier={2} className="p-4">
        Tier 2 rim
      </Glass>
      <Glass tier={3} className="p-4">
        Tier 3 chrome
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

export { GlassSurfacesDemo }
