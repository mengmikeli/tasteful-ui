import { Badge } from "@/components/ui/badge"
import { CopyCommand } from "@/components/showcase/copy-command"

function DemoSection({
  id,
  index,
  title,
  takeaway,
  command,
  guide,
  children,
}: {
  id: string
  index: string
  title: string
  takeaway: string
  command: string
  guide: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t py-16">
      <div className="mb-8 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline">{index}</Badge>
          <h2 className="font-heading text-2xl tracking-tight">{title}</h2>
        </div>
        <p className="max-w-2xl text-muted-foreground">{takeaway}</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <CopyCommand command={command} />
          <a
            href={guide}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Read the guide
          </a>
        </div>
      </div>
      {children}
    </section>
  )
}

function CompareGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">{children}</div>
  )
}

function Panel({
  label,
  hint,
  children,
}: {
  label: "Stock" | "Tasteful"
  hint: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-[280px] flex-col rounded-2xl border bg-card p-4">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  )
}

export { DemoSection, CompareGrid, Panel }
