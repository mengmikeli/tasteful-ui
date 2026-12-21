import { cn } from "@/lib/utils"

type DemoBackdrop = "clean" | "editorial"

function EditorialCanvas() {
  return (
    <div className="tasteful-demo-stage-canvas" aria-hidden="true">
      <div className="tasteful-demo-stage-mast">
        <span>Tasteful Digest</span>
        <span>Vol. 04 · Optical notes</span>
      </div>
      <div className="tasteful-demo-stage-rule" />
      <p className="tasteful-demo-stage-kicker">Specimen 18 / 24</p>
      <p className="tasteful-demo-stage-display">Quiet surfaces, earned.</p>
      <p className="tasteful-demo-stage-copy">
        Hairline rims and frost should sample real type, rules, and plates —
        not a wash of colored blur.
      </p>
      <div className="tasteful-demo-stage-plates">
        <div className="tasteful-demo-stage-plate tasteful-demo-stage-plate-arch">
          <span />
          <span />
          <span />
        </div>
        <div className="tasteful-demo-stage-plate tasteful-demo-stage-plate-app">
          <div className="tasteful-demo-stage-app-row">
            <b />
            <i />
          </div>
          <div className="tasteful-demo-stage-app-row">
            <b />
            <i />
          </div>
          <div className="tasteful-demo-stage-app-row">
            <b />
            <i />
          </div>
        </div>
      </div>
    </div>
  )
}

function DemoStage({
  theme,
  children,
  className,
  backdrop = "clean",
  reducedMotion,
  reducedTransparency,
}: {
  theme: "ink" | "studio"
  children: React.ReactNode
  className?: string
  backdrop?: DemoBackdrop
  reducedMotion?: boolean
  reducedTransparency?: boolean
}) {
  return (
    <div
      data-tasteful-theme={theme}
      data-backdrop={backdrop}
      data-tasteful-reduced-motion={reducedMotion ? "true" : undefined}
      data-tasteful-reduced-transparency={
        reducedTransparency ? "true" : undefined
      }
      className={cn(
        "tasteful-demo-stage",
        theme === "ink" ? "tasteful-ink" : "tasteful-studio",
        className
      )}
    >
      <p className="tasteful-demo-stage-label">
        {theme === "ink" ? "Ink" : "Studio"}
      </p>
      {backdrop === "editorial" ? <EditorialCanvas /> : null}
      <div className="tasteful-demo-stage-body">{children}</div>
    </div>
  )
}

function DemoStages({
  render,
  className,
  backdrop = "clean",
  reducedMotion,
  reducedTransparency,
}: {
  render: () => React.ReactNode
  className?: string
  backdrop?: DemoBackdrop
  reducedMotion?: boolean
  reducedTransparency?: boolean
}) {
  return (
    <div className={cn("grid gap-4", className)}>
      <DemoStage
        theme="ink"
        backdrop={backdrop}
        reducedMotion={reducedMotion}
        reducedTransparency={reducedTransparency}
      >
        {render()}
      </DemoStage>
      <DemoStage
        theme="studio"
        backdrop={backdrop}
        reducedMotion={reducedMotion}
        reducedTransparency={reducedTransparency}
      >
        {render()}
      </DemoStage>
    </div>
  )
}

export { DemoStage, DemoStages }
export type { DemoBackdrop }
