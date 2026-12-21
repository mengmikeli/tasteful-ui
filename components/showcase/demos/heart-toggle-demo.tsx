"use client"

import * as React from "react"

import { HeartToggle, Toaster, toast } from "@tasteful-ui/react"

import { DemoStages } from "@/components/showcase/demo-stage"

function HeartTogglePlayground() {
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
      <button
        type="button"
        className="self-start text-sm underline"
        style={{ color: "var(--tasteful-text-muted)" }}
        onClick={() => setFailNext(true)}
      >
        Fail the next action
      </button>
      <p className="text-sm" style={{ color: "var(--tasteful-text-dim)" }}>
        Tap to like. Hold or Shift+Click to adopt.
      </p>
    </div>
  )
}

function HeartToggleDemo() {
  return (
    <>
      <DemoStages render={() => <HeartTogglePlayground />} />
      <Toaster />
    </>
  )
}

export { HeartToggleDemo }
