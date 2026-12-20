"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type StableLabelButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "children"
> & {
  labels: readonly string[]
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
}

function StableLabelButton({
  labels,
  index,
  defaultIndex = 0,
  onIndexChange,
  className,
  onClick,
  ...props
}: StableLabelButtonProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultIndex)
  const current = index ?? uncontrolled
  const label = labels[current] ?? labels[0]

  return (
    <Button
      className={cn("relative", className)}
      onClick={(event, details) => {
        onClick?.(event, details)
        if (event.defaultPrevented) return
        const next = (current + 1) % labels.length
        if (index === undefined) setUncontrolled(next)
        onIndexChange?.(next)
      }}
      {...props}
    >
      <span className="inline-grid justify-items-center" aria-hidden="true">
        {labels.map((item, i) => (
          <span
            key={item}
            data-on={i === current ? "true" : "false"}
            className="col-start-1 row-start-1 whitespace-nowrap transition-opacity duration-150 ease-out data-[on=false]:opacity-0 motion-reduce:transition-none"
          >
            {item}
          </span>
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </Button>
  )
}

export { StableLabelButton }
