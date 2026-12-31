import type { Metadata } from "next"

import { ComponentCard } from "@/components/docs/component-card"
import { CopyCommand } from "@/components/showcase/copy-command"
import {
  ALL_INSTALL,
  componentsBySurface,
  populatedSurfaces,
} from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Components · tasteful-ui",
  description:
    "Interaction craft upgrades and shell components, grouped by overlays, buttons, navigation, feedback, surfaces, and theme.",
}

export default function ComponentsOverviewPage() {
  return (
    <div className="pb-16">
      <p className="mb-2 text-sm text-muted-foreground">Components</p>
      <h1 className="font-heading text-3xl tracking-tight sm:text-4xl">
        Craft upgrades and shell components
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Each page is a playable Stock vs Tasteful workbench, with the craft
        rule, install command, markdown guide, and a live Agent Inspector.
      </p>
      <div className="mt-6 w-full max-w-full">
        <CopyCommand command={ALL_INSTALL} />
      </div>

      <div className="mt-12 flex flex-col gap-10">
        {populatedSurfaces().map((surface) => (
          <section key={surface.id}>
            <h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase">
              {surface.title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {componentsBySurface(surface.id).map((item) => (
                <ComponentCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
