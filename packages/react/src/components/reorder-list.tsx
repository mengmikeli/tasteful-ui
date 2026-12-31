"use client"

/*
 * Drag-to-reorder with layout springs and keyboard grab.
 * Motion (https://github.com/motiondivision/motion, MIT) supplies the
 * gesture, inertia, and layout engine. Tasteful keeps the 32px capsule
 * rows, reduced-motion snap, and Stock-honest comparison.
 */

import * as React from "react"
import { Reorder, useReducedMotion } from "motion/react"

import { cn } from "../lib/cn"
import { prefersReducedMotion, subscribeReducedMotion } from "../lib/media"

export type ReorderListItem = {
  id: string
  label: string
}

export type ReorderListProps = {
  items: ReorderListItem[]
  onReorder: (items: ReorderListItem[]) => void
  className?: string
  "aria-label"?: string
}

function moveItem(items: ReorderListItem[], from: number, to: number) {
  if (to < 0 || to >= items.length || from === to) return items
  const next = [...items]
  const [picked] = next.splice(from, 1)
  next.splice(to, 0, picked)
  return next
}

function ReorderList({
  items,
  onReorder,
  className,
  "aria-label": ariaLabel = "Reorderable list",
}: ReorderListProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const motionPref = useReducedMotion()
  const [flagReduce, setFlagReduce] = React.useState(false)
  React.useEffect(() => {
    const node = rootRef.current
    const sync = () => setFlagReduce(prefersReducedMotion(node))
    sync()
    return subscribeReducedMotion(node, sync)
  }, [])
  const reduce = Boolean(motionPref) || flagReduce
  const ids = items.map((item) => item.id)

  return (
    <div ref={rootRef} className={cn("tasteful-reorder", className)}>
      <p className="tasteful-reorder-hint">
        Drag a row, or focus it and press Space, then arrows.
      </p>
      <Reorder.Group
        as="ol"
        axis="y"
        values={ids}
        onReorder={(nextIds) => {
          const map = new Map(items.map((item) => [item.id, item]))
          onReorder(nextIds.map((id) => map.get(id)!).filter(Boolean))
        }}
        className="tasteful-reorder-list"
        aria-label={ariaLabel}
      >
        {items.map((item, index) => (
          <Reorder.Item
            key={item.id}
            value={item.id}
            className="tasteful-reorder-item"
            dragListener={!reduce}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 520, damping: 38, mass: 0.7 }
            }
            whileDrag={reduce ? undefined : { scale: 1.02 }}
          >
            <span className="tasteful-reorder-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="tasteful-reorder-label">{item.label}</span>
            <span className="tasteful-reorder-keys">
              <button
                type="button"
                className="tasteful-reorder-nudge"
                aria-label={`Move ${item.label} up`}
                disabled={index === 0}
                onClick={() => onReorder(moveItem(items, index, index - 1))}
              >
                Up
              </button>
              <button
                type="button"
                className="tasteful-reorder-nudge"
                aria-label={`Move ${item.label} down`}
                disabled={index === items.length - 1}
                onClick={() => onReorder(moveItem(items, index, index + 1))}
              >
                Down
              </button>
            </span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  )
}

export { ReorderList }
