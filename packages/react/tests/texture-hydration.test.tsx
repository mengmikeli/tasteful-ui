import { renderToString } from "react-dom/server"
import { hydrateRoot } from "react-dom/client"
import { act } from "react"
import { describe, expect, it, vi } from "vitest"

import { SurfaceCard, Texture, Well } from "../src/index"

describe("texture hydration", () => {
  it("hydrates textured surfaces without mismatch warnings", async () => {
    const ui = (
      <div>
        <SurfaceCard texture="grain" textureIntensity="medium">
          Card
        </SurfaceCard>
        <Well texture="emboss">Well</Well>
        <Texture texture="dither" textureDensity={0.9}>
          Plate
        </Texture>
      </div>
    )
    const html = renderToString(ui)
    const host = document.createElement("div")
    host.innerHTML = html
    document.body.appendChild(host)
    const errors: string[] = []
    const spy = vi.spyOn(console, "error").mockImplementation((...args) => {
      errors.push(args.map(String).join(" "))
    })
    await act(async () => {
      hydrateRoot(host, ui)
    })
    spy.mockRestore()
    host.remove()
    expect(errors.filter((line) => /hydrat/i.test(line))).toEqual([])
  })
})
