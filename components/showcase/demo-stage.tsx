import { cn } from "@/lib/utils"

function DemoStage({
  theme,
  children,
  className,
}: {
  theme: "ink" | "studio"
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-tasteful-theme={theme}
      className={cn(
        "tasteful-demo-stage",
        theme === "ink" ? "tasteful-ink" : "tasteful-studio",
        className
      )}
    >
      <div className="tasteful-demo-stage-orbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="tasteful-demo-stage-label">
        {theme === "ink" ? "Ink" : "Studio"}
      </p>
      {children}
    </div>
  )
}

function DemoStages({
  render,
  className,
}: {
  render: () => React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("grid gap-4", className)}>
      <DemoStage theme="ink">{render()}</DemoStage>
      <DemoStage theme="studio">{render()}</DemoStage>
    </div>
  )
}

export { DemoStage, DemoStages }
