"use client"

import { PressSpringButton, PressSpringLink } from "@tasteful-ui/react"

import { Phase1Workbench } from "@/components/showcase/phase1-workbench"

function TastefulPress() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PressSpringButton>Press me</PressSpringButton>
      <PressSpringLink href="#press">Pill link</PressSpringLink>
    </div>
  )
}

function StockPress() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="tasteful-stock-button">
        Press me
      </button>
      <a href="#press" className="tasteful-stock-button">
        Stock link
      </a>
    </div>
  )
}

function PressSpringDemo() {
  return (
    <Phase1Workbench
      stockHint="no press scale"
      tastefulHint="squish, then spring past rest"
      renderTasteful={() => <TastefulPress />}
      renderStock={() => <StockPress />}
    />
  )
}

export { PressSpringDemo }
