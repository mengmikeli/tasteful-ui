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
})
