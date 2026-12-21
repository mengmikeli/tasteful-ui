"use client"

import { PressSpringButton, PressSpringLink } from "@tasteful-ui/react"

import { DemoStages } from "@/components/showcase/demo-stage"

function PressSpringPlayground() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PressSpringButton>Press me</PressSpringButton>
      <PressSpringLink href="#press">Pill link</PressSpringLink>
    </div>
  )
}

function PressSpringDemo() {
  return <DemoStages render={() => <PressSpringPlayground />} />
}

export { PressSpringDemo }
