"use client"

import { Glass, StatWell, SurfaceCard, Well, WellRow } from "@tasteful-ui/react"

import { Phase1Workbench } from "@/components/showcase/phase1-workbench"

function TastefulGlass({ refraction }: { refraction: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Glass tier={1} refraction={refraction} className="p-4">
        <p className="text-sm font-medium">Tier 1 frost</p>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--tasteful-text-muted)" }}
        >
          Soft blur over the editorial stage.
        </p>
      </Glass>
      <Glass tier={2} refraction={refraction} className="p-4">
        <p className="text-sm font-medium">Tier 2 rim</p>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--tasteful-text-muted)" }}
        >
          Hairline specular, pointer sheen, optional lens.
        </p>
      </Glass>
      <Glass tier={3} refraction={refraction} className="p-4">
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
        className="md:col-span-2"
        stats={[
          { label: "Reports", value: 24 },
          { label: "Liked", value: 8 },
        ]}
      />
    </div>
  )
}

function StockGlass() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {["Tier 1 frost", "Tier 2 rim", "Tier 3 chrome"].map((title) => (
        <div key={title} className="tasteful-stock-card">
          <p className="text-sm font-medium">{title}</p>
          <p className="mt-1 text-sm opacity-70">
            Flat 1px gray card, no blur.
          </p>
        </div>
      ))}
      <div className="tasteful-stock-card">
        <p className="text-sm">Plain card with divider lines</p>
        <p className="mt-3 border-t border-current/15 pt-2 text-sm">
          First row
        </p>
        <p className="mt-2 border-t border-current/15 pt-2 text-sm">
          Second row
        </p>
      </div>
      <div className="tasteful-stock-card md:col-span-2">
        <div className="flex gap-6 text-sm">
          <div>
            <div className="font-semibold">24</div>
            <div className="opacity-70">Reports</div>
          </div>
          <div>
            <div className="font-semibold">8</div>
            <div className="opacity-70">Liked</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function GlassSurfacesDemo() {
  return (
    <Phase1Workbench
      backdrop="editorial"
      refractionToggle
      renderTasteful={({ refraction }) => (
        <TastefulGlass refraction={refraction} />
      )}
      renderStock={() => <StockGlass />}
    />
  )
}

export { GlassSurfacesDemo }
