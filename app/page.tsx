import { CommandDemo } from "@/components/showcase/demos/command-demo"
import { DialogDemo } from "@/components/showcase/demos/dialog-demo"
import { HoldDeleteDemo } from "@/components/showcase/demos/hold-delete-demo"
import { HoverTooltipDemo } from "@/components/showcase/demos/hover-tooltip-demo"
import { LabelSwapDemo } from "@/components/showcase/demos/label-swap-demo"
import { PopoverDemo } from "@/components/showcase/demos/popover-demo"
import { ToastDemo } from "@/components/showcase/demos/toast-demo"
import { DemoSection } from "@/components/showcase/demo-section"
import { ThemeToggle } from "@/components/showcase/theme-toggle"
import { Badge } from "@/components/ui/badge"

const NAV = [
  ["popover", "Popover"],
  ["label", "Label"],
  ["hold", "Hold"],
  ["dialog", "Dialog"],
  ["command", "Command"],
  ["toast", "Toast"],
  ["hover", "Hover"],
] as const

export default function Page() {
  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="font-heading text-sm font-medium whitespace-nowrap">tasteful-ui</span>
            <Badge variant="secondary">v1</Badge>
          </div>
          <nav className="flex max-w-[min(100%,28rem)] flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <section className="py-16">
          <p className="mb-3 text-sm text-muted-foreground">
            Interaction craft for shadcn/ui + ui-sdk
          </p>
          <h1 className="max-w-3xl font-heading text-4xl tracking-tight text-balance sm:text-5xl">
            Stock components, then the same controls with the details that make
            them feel inevitable.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Seven playable upgrades. Each pair is identical except for the
            motion, timing, or geometry. Built on Next.js, Tailwind, shadcn/ui,
            and @ui-sdk/core so people can use them and agents can drive them.
          </p>
        </section>

        <DemoSection
          id="popover"
          index="01"
          title="Popover / DropdownMenu"
          takeaway="A flipped menu should grow from the corner that actually landed next to the trigger, not from a hardcoded top-right origin."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/origin-aware-popover.json"
          guide="/guides/origin-aware-popover.md"
        >
          <PopoverDemo />
        </DemoSection>

        <DemoSection
          id="label"
          index="02"
          title="Stable-width label swap"
          takeaway="Stack every label in one grid cell so Copy / Copied never shoves the rest of the toolbar sideways."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/stable-label-swap.json"
          guide="/guides/stable-label-swap.md"
        >
          <LabelSwapDemo />
        </DemoSection>

        <DemoSection
          id="hold"
          index="03"
          title="Hold to delete"
          takeaway="A destructive action should fill while held, drain if you let go, and fire only when the hold completes."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/hold-to-delete.json"
          guide="/guides/hold-to-delete.md"
        >
          <HoldDeleteDemo />
        </DemoSection>

        <DemoSection
          id="dialog"
          index="04"
          title="Exit faster than enter"
          takeaway="Opening can take 250ms because the user is watching; closing should leave in 150ms so the page is usable again."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/exit-faster-than-enter.json"
          guide="/guides/exit-faster-than-enter.md"
        >
          <DialogDemo />
        </DemoSection>

        <DemoSection
          id="command"
          index="05"
          title="Command menu highlight"
          takeaway="Arrow keys should move the highlight. The list only scrolls when the highlight reaches an edge."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/cmdk-highlight-nearest.json"
          guide="/guides/cmdk-highlight-nearest.md"
        >
          <CommandDemo />
        </DemoSection>

        <DemoSection
          id="toast"
          index="06"
          title="Toast pause and friction"
          takeaway="A toast should wait while you read it, and a swipe the wrong way should resist like a rubber band."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/toast-pause-friction.json"
          guide="/guides/toast-pause-friction.md"
        >
          <ToastDemo />
        </DemoSection>

        <DemoSection
          id="hover"
          index="07"
          title="HoverCard and Tooltip"
          takeaway="Keep a hover card open across the diagonal gap, and let a toolbar delay only the first tooltip."
          command="npx shadcn add https://tasteful-ui.vercel.app/r/safe-hover-tooltip.json"
          guide="/guides/safe-hover-tooltip.md"
        >
          <HoverTooltipDemo />
        </DemoSection>
      </main>
    </div>
  )
}
