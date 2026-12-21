"use client"

import { PressSpringButton, PressSpringLink } from "@tasteful-ui/react"

function PressSpringDemo() {
  return (
    <div
      data-tasteful-theme="ink"
      className="tasteful-ink flex flex-wrap items-center gap-3 rounded-2xl p-6"
      style={{ background: "var(--tasteful-bg)" }}
    >
      <PressSpringButton>Press me</PressSpringButton>
      <PressSpringLink href="#press">Pill link</PressSpringLink>
    </div>
  )
}

export { PressSpringDemo }
