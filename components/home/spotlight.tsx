"use client"

import * as React from "react"
import Link from "next/link"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react"

import { ComponentWorkbench } from "@/components/docs/component-workbench"
import { Button } from "@/components/ui/button"
import { getComponent, SPOTLIGHT_SLUGS } from "@/lib/catalog"
import { prefersReducedMotion } from "@/lib/craft"
import { cn } from "@/lib/utils"

const ROTATE_MS = 9000

function Spotlight() {
  const [index, setIndex] = React.useState(0)
  const [autoRotate, setAutoRotate] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const slug = SPOTLIGHT_SLUGS[index] ?? SPOTLIGHT_SLUGS[0]
  const item = getComponent(slug)
  const rotating = autoRotate && !paused

  React.useEffect(() => {
    if (!autoRotate || paused || prefersReducedMotion()) return
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % SPOTLIGHT_SLUGS.length)
    }, ROTATE_MS)
    return () => window.clearInterval(id)
  }, [autoRotate, paused])

  function pauseForInteraction() {
    setPaused(true)
  }

  function select(next: number) {
    setIndex((next + SPOTLIGHT_SLUGS.length) % SPOTLIGHT_SLUGS.length)
    setPaused(true)
  }

  if (!item) return null

  return (
    <section className="border-t py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm text-muted-foreground">
            Featured spotlight
          </p>
          <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
            One playable Stock vs Tasteful demo at a time
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            shape="pill"
            className="size-8"
            aria-label="Previous spotlight demo"
            onClick={() => select(index - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            shape="pill"
            className="size-8"
            aria-label="Next spotlight demo"
            onClick={() => select(index + 1)}
          >
            <ChevronRightIcon />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            shape="pill"
            className="h-8"
            onClick={() => {
              if (rotating) {
                setAutoRotate(false)
                setPaused(false)
                return
              }
              setAutoRotate(true)
              setPaused(false)
            }}
          >
            {rotating ? <PauseIcon /> : <PlayIcon />}
            {rotating ? "Auto-rotate on" : "Auto-rotate off"}
          </Button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Flagship demos"
        className="mb-6 flex flex-wrap gap-2"
      >
        {SPOTLIGHT_SLUGS.map((flagship, flagshipIndex) => {
          const flagshipItem = getComponent(flagship)
          if (!flagshipItem) return null
          const selected = flagshipIndex === index
          return (
            <button
              key={flagship}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={cn(
                "h-8 rounded-full border px-3 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
              onClick={() => select(flagshipIndex)}
              onKeyDown={(event) => {
                if (
                  event.key !== "ArrowRight" &&
                  event.key !== "ArrowLeft" &&
                  event.key !== "Home" &&
                  event.key !== "End"
                ) {
                  return
                }
                event.preventDefault()
                const next =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? SPOTLIGHT_SLUGS.length - 1
                      : (flagshipIndex +
                          (event.key === "ArrowRight" ? 1 : -1) +
                          SPOTLIGHT_SLUGS.length) %
                        SPOTLIGHT_SLUGS.length
                select(next)
                const tabs =
                  event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                    "[role=tab]"
                  )
                tabs?.[next]?.focus()
              }}
            >
              {flagshipItem.name}
            </button>
          )
        })}
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <h3 className="font-heading text-xl tracking-tight">{item.name}</h3>
          <p className="mt-2 text-muted-foreground">{item.takeaway}</p>
        </div>
        <Link
          href={`/components/${item.slug}`}
          className="shrink-0 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Open full page →
        </Link>
      </div>

      <div
        onPointerEnter={pauseForInteraction}
        onFocusCapture={pauseForInteraction}
        onPointerDown={pauseForInteraction}
      >
        <ComponentWorkbench key={item.slug} slug={item.slug} />
      </div>
    </section>
  )
}

export { Spotlight }
