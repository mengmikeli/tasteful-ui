import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import type { ComponentEntry } from "@/lib/catalog"

function ComponentCard({ item }: { item: ComponentEntry }) {
  return (
    <Link
      href={`/components/${item.slug}`}
      className="group flex flex-col gap-2 rounded-2xl border bg-card p-4 transition-colors hover:bg-muted/40"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-base tracking-tight group-hover:underline group-hover:underline-offset-4">
          {item.name}
        </h3>
        <Badge variant="outline">{item.tags[0]}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">{item.takeaway}</p>
    </Link>
  )
}

export { ComponentCard }
