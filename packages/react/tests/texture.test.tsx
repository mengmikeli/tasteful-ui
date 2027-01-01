import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  PressSpringButton,
  SurfaceCard,
  Texture,
  TextureProvider,
  Well,
} from "../src/index"
import { densityStop, resolveTexture } from "../src/lib/texture"

describe("textures", () => {
  it("defaults to none and does not mark the host", () => {
    render(<SurfaceCard data-testid="card">Plain</SurfaceCard>)
    expect(screen.getByTestId("card")).not.toHaveAttribute("data-texture")
  })

  it("maps texture and density onto data attributes", () => {
    render(
      <SurfaceCard data-testid="card" texture="hatch" textureDensity={0.7}>
        Hatch
      </SurfaceCard>
    )
    const card = screen.getByTestId("card")
    expect(card).toHaveAttribute("data-texture", "hatch")
    expect(card).toHaveAttribute("data-texture-density", "70")
    expect(card.querySelector(".tasteful-texture-layer")).toHaveAttribute(
      "aria-hidden",
      "true"
    )
  })

  it("does not inherit a parent card texture into a nested well", () => {
    render(
      <SurfaceCard texture="grain">
        <Well data-testid="well">Inbox</Well>
      </SurfaceCard>
    )
    expect(screen.getByTestId("well")).not.toHaveAttribute("data-texture")
  })

  it("lets a provider set defaults without forcing nested overrides", () => {
    render(
      <TextureProvider texture="grain" textureIntensity="subtle">
        <SurfaceCard data-testid="card">Card</SurfaceCard>
        <Well data-testid="well" texture="none">
          Well
        </Well>
      </TextureProvider>
    )
    expect(screen.getByTestId("card")).toHaveAttribute("data-texture", "grain")
    expect(screen.getByTestId("well")).not.toHaveAttribute("data-texture")
  })

  it("snaps continuous density onto the five tone stops", () => {
    expect(densityStop(0.12)).toBe(10)
    expect(densityStop(0.51)).toBe(50)
    expect(resolveTexture("dither", "bold", undefined).stop).toBe(70)
  })

  it("keeps press and texture wrapper boxes independent of the overlay", () => {
    const { rerender } = render(
      <PressSpringButton data-testid="press">Press</PressSpringButton>
    )
    const press = screen.getByTestId("press")
    const before = press.getBoundingClientRect()
    rerender(
      <PressSpringButton data-testid="press" texture="emboss">
        Press
      </PressSpringButton>
    )
    const after = screen.getByTestId("press").getBoundingClientRect()
    expect(after.width).toBe(before.width)
    expect(after.height).toBe(before.height)

    const { rerender: rerenderTexture } = render(
      <Texture data-testid="wrap">Plate</Texture>
    )
    const wrap = screen.getByTestId("wrap")
    const wrapBefore = {
      width: wrap.style.width,
      padding: getComputedStyle(wrap).padding,
    }
    rerenderTexture(
      <Texture data-testid="wrap" texture="grain">
        Plate
      </Texture>
    )
    expect(getComputedStyle(screen.getByTestId("wrap")).padding).toBe(
      wrapBefore.padding
    )
  })
})
