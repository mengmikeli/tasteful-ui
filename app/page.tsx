import Link from "next/link"

import { ComponentCard } from "@/components/docs/component-card"
import { Spotlight } from "@/components/home/spotlight"
import { CopyCommand } from "@/components/showcase/copy-command"
import { Button } from "@/components/ui/button"
import {
  ALL_INSTALL,
  componentsBySurface,
  populatedSurfaces,
} from "@/lib/catalog"

export default function Page() {
  return (
    <div className="min-h-svh bg-background">
      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <section className="py-12 sm:py-16">
          <div className="mb-6 grid gap-2 border-y py-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase sm:grid-cols-3">
            <span>Taste layer / 0.3</span>
            <span>Stock vs Tasteful</span>
            <span className="sm:text-right">
              Accent{" "}
              <span className="text-[#6b8f12] dark:text-[#c8f542]">
                #C8F542
              </span>
            </span>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">
            Taste, explained, for people building with AI
          </p>
          <h1 className="max-w-3xl font-heading text-4xl tracking-tight text-balance sm:text-5xl">
            Stock components, then the same controls with the details that make
            them feel inevitable.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Interaction craft as a registry and as the @tasteful-ui/react
            package. Play Stock vs Tasteful upgrades, generate an accent theme,
            and check the result the way an agent should.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button shape="pill" render={<Link href="/components" />}>
              Browse components
            </Button>
            <div className="min-w-0 flex-1">
              <CopyCommand command={ALL_INSTALL} />
            </div>
          </div>
        </section>

        <Spotlight />

        <section className="border-t py-16">
          <div className="mb-8">
            <p className="mb-2 text-sm text-muted-foreground">Library</p>
            <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
              Grouped by surface
            </h2>
          </div>
          <div className="flex flex-col gap-10">
            {populatedSurfaces().map((surface) => (
              <div key={surface.id}>
                <h3 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground uppercase">
                  {surface.title}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {componentsBySurface(surface.id).map((item) => (
                    <ComponentCard key={item.slug} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="for-agents" className="scroll-mt-24 border-t py-16">
          <p className="mb-2 text-sm text-muted-foreground">For agents</p>
          <h2 className="max-w-2xl font-heading text-2xl tracking-tight sm:text-3xl">
            The same craft, indexed for tools that install and drive UI.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Agents can read the machine-readable index, follow the skill, and
            install from the registry. Live demos expose state through
            @ui-sdk/core createAgent and agentTools.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <a
              href="/llms.txt"
              className="rounded-2xl border bg-card p-4 hover:bg-muted/40"
            >
              <p className="font-medium">llms.txt</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Component pages, guides, and registry links.
              </p>
            </a>
            <a
              href="/skills/SKILL.md"
              className="rounded-2xl border bg-card p-4 hover:bg-muted/40"
            >
              <p className="font-medium">SKILL.md</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Taste, explained: when to use each piece, why it works, and how
                to verify it.
              </p>
            </a>
            <a
              href="/r/registry.json"
              className="rounded-2xl border bg-card p-4 hover:bg-muted/40"
            >
              <p className="font-medium">Registry JSON</p>
              <p className="mt-1 text-sm text-muted-foreground">
                shadcn registry index for every v1 item.
              </p>
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
