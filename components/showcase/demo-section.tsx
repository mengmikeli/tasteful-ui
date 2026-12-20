function CompareGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 lg:grid-cols-2">{children}</div>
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

export { CompareGrid, Panel }
