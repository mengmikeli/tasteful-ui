"use client"

import * as React from "react"

import {
  HeartToggle,
  PressSpringButton,
  Toaster,
  toast,
} from "@tasteful-ui/react"

import { Phase1Workbench } from "@/components/showcase/phase1-workbench"

function TastefulHeart() {
  const [failNext, setFailNext] = React.useState(false)

  return (
    <div className="flex flex-col items-start gap-4">
      <HeartToggle
        onAction={async (next) => {
          if (failNext) {
            setFailNext(false)
            throw new Error("Could not save")
          }
          toast(
            next === "adopted"
              ? "Adopted"
              : next === "liked"
                ? "Liked"
                : "Cleared"
          )
        }}
        onError={() => toast("Could not save", { variant: "error" })}
      />
      <PressSpringButton
        className="tasteful-press-secondary self-start"
        onClick={() => setFailNext(true)}
      >
        Fail the next action
      </PressSpringButton>
      <p
        className="min-h-10 text-sm"
        style={{ color: "var(--tasteful-text-dim)" }}
      >
        Tap to like. Hold or Shift+Click to adopt.
      </p>
    </div>
  )
}

function StockHeart() {
  const [liked, setLiked] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-4">
      <button
        type="button"
        className="tasteful-stock-heart"
        aria-pressed={liked}
        onClick={() => setLiked((value) => !value)}
      >
        {liked ? "Liked" : "Like"}
      </button>
      <span className="tasteful-compare-toast-slot" aria-hidden="true" />
      <p
        className="min-h-10 text-sm"
        style={{ color: "var(--tasteful-text-dim)" }}
      >
        Instant two-state toggle. No hold-to-adopt, no rollback.
      </p>
    </div>
  )
}

function HeartToggleDemo() {
  return (
    <>
      <Phase1Workbench
        stockHint="instant two-state toggle"
        tastefulHint="like, hold to adopt, rollback"
        renderTasteful={() => <TastefulHeart />}
        renderStock={() => <StockHeart />}
      />
      <Toaster />
    </>
  )
}

export { HeartToggleDemo }
