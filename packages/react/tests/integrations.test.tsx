import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { ReorderList } from "../src/motion"
import { ShaderCover } from "../src/shaders"

describe("ReorderList", () => {
  it("moves a row with the Down control", async () => {
    const user = userEvent.setup()
    const onReorder = vi.fn()
    const items = [
      { id: "inbox", label: "Inbox" },
      { id: "drafts", label: "Drafts" },
    ]
    const { rerender } = render(
      <ReorderList items={items} onReorder={onReorder} />
    )
    await user.click(screen.getByRole("button", { name: "Move Inbox down" }))
    expect(onReorder).toHaveBeenCalledWith([
      { id: "drafts", label: "Drafts" },
      { id: "inbox", label: "Inbox" },
    ])
    rerender(
      <ReorderList
        items={[
          { id: "drafts", label: "Drafts" },
          { id: "inbox", label: "Inbox" },
        ]}
        onReorder={onReorder}
      />
    )
    expect(screen.getByText("Drafts")).toBeInTheDocument()
  })
})

describe("ShaderCover", () => {
  it("renders a static fallback before the canvas loads", () => {
    render(<ShaderCover>Specimen</ShaderCover>)
    expect(screen.getByText("Specimen")).toBeInTheDocument()
    expect(document.querySelector(".tasteful-shader-cover")).toHaveAttribute(
      "data-live",
      "false"
    )
  })

  it("stays on the still fallback when reduced motion is flagged", async () => {
    const stage = document.createElement("div")
    stage.setAttribute("data-tasteful-reduced-motion", "true")
    document.body.appendChild(stage)
    render(<ShaderCover>Specimen</ShaderCover>, { container: stage })
    expect(document.querySelector(".tasteful-shader-cover")).toHaveAttribute(
      "data-live",
      "false"
    )
    stage.remove()
  })

  it("stays on the still fallback when WebGL2 is unavailable", async () => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = () => null
    const errors: unknown[] = []
    const onError = (event: ErrorEvent) => {
      errors.push(event.error ?? event.message)
    }
    window.addEventListener("error", onError)
    try {
      render(<ShaderCover>Specimen</ShaderCover>)
      await new Promise((resolve) => setTimeout(resolve, 50))
      expect(document.querySelector(".tasteful-shader-cover")).toHaveAttribute(
        "data-live",
        "false"
      )
      expect(document.querySelector(".tasteful-shader-canvas")).toBeNull()
      expect(errors).toEqual([])
    } finally {
      HTMLCanvasElement.prototype.getContext = getContext
      window.removeEventListener("error", onError)
    }
  })
})
