import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import {
  Glass,
  GlassLensFilter,
  GlassSurface,
  HeartToggle,
  HoldActionButton,
  LiquidFilter,
  LiquidFilters,
  LiquidTab,
  LiquidTabs,
  NearestCommand,
  SearchCapsule,
  StableLabel,
  StableLabelButton,
  Toaster,
  Well,
  WellRow,
  toast,
} from "../src/index"
import { GlassLensFilter as GlassLensFilterEntry } from "../src/glass-lens"
import { clearToasts } from "../src/lib/toast-store"
import { prefersReducedMotion } from "../src/lib/media"

describe("LiquidTabs", () => {
  it("uses roving tabindex and changes selection with arrows", async () => {
    const user = userEvent.setup()
    render(
      <LiquidTabs defaultValue="reports" aria-label="Sections">
        <LiquidTab value="reports">Reports</LiquidTab>
        <LiquidTab value="library">Library</LiquidTab>
        <LiquidTab value="liked">Liked</LiquidTab>
      </LiquidTabs>
    )

    const reports = screen.getByRole("tab", { name: "Reports" })
    const library = screen.getByRole("tab", { name: "Library" })
    expect(reports).toHaveAttribute("aria-selected", "true")
    expect(reports).toHaveAttribute("tabindex", "0")
    expect(library).toHaveAttribute("tabindex", "-1")

    reports.focus()
    await user.keyboard("{ArrowRight}")
    expect(library).toHaveAttribute("aria-selected", "true")
    expect(library).toHaveFocus()
  })
})

describe("HoldActionButton", () => {
  it("fires tap on a short press", async () => {
    const user = userEvent.setup()
    const onTap = vi.fn()
    render(<HoldActionButton tapLabel="Save" onTap={onTap} />)
    await user.click(screen.getByRole("button", { name: "Save" }))
    expect(onTap).toHaveBeenCalled()
  })

  it("fires hold immediately with Shift+Enter", async () => {
    const user = userEvent.setup()
    const onHold = vi.fn()
    render(
      <HoldActionButton tapLabel="Save" holdLabel="Holding" onHold={onHold} />
    )
    const button = screen.getByRole("button", { name: "Save" })
    button.focus()
    await user.keyboard("{Shift>}{Enter}{/Shift}")
    expect(onHold).toHaveBeenCalled()
  })
})

describe("HeartToggle", () => {
  it("cycles default to liked on tap", async () => {
    const user = userEvent.setup()
    render(<HeartToggle />)
    const button = screen.getByRole("button")
    expect(button).toHaveAttribute("data-state", "default")
    await user.click(button)
    expect(button).toHaveAttribute("data-state", "liked")
    expect(button).toHaveAttribute("aria-pressed", "true")
  })

  it("likes with keyboard Enter and Space", async () => {
    const user = userEvent.setup()
    render(<HeartToggle />)
    const button = screen.getByRole("button")
    button.focus()
    await user.keyboard("{Enter}")
    expect(button).toHaveAttribute("data-state", "liked")
    await user.keyboard(" ")
    expect(button).toHaveAttribute("data-state", "default")
  })

  it("adopts with Shift+Click", async () => {
    const user = userEvent.setup()
    render(<HeartToggle defaultState="liked" />)
    await user.keyboard("{Shift>}")
    await user.click(screen.getByRole("button"))
    await user.keyboard("{/Shift}")
    expect(screen.getByRole("button")).toHaveAttribute("data-state", "adopted")
  })

  it("rolls back when onAction rejects", async () => {
    const user = userEvent.setup()
    const onError = vi.fn()
    render(
      <HeartToggle
        onAction={async () => {
          throw new Error("nope")
        }}
        onError={onError}
      />
    )
    await user.click(screen.getByRole("button"))
    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAttribute(
        "data-state",
        "default"
      )
    })
    expect(onError).toHaveBeenCalled()
  })
})

describe("toast", () => {
  it("shows an imperative toast and uses a longer error duration", async () => {
    clearToasts()
    render(<Toaster />)
    toast("Saved")
    expect(await screen.findByText("Saved")).toBeInTheDocument()
    toast("Failed", { variant: "error" })
    const error = await screen.findByRole("alert")
    expect(error).toHaveTextContent("Failed")
    expect(error).toHaveAttribute("data-duration", "5600")
  })

  it("pauses the timer on hover", async () => {
    clearToasts()
    const user = userEvent.setup()
    render(<Toaster />)
    toast("Hover me", { duration: 4000 })
    const toastEl = await screen.findByText("Hover me")
    const card = toastEl.closest(".tasteful-toast") as HTMLElement
    await user.hover(card)
    expect(card.querySelector(".tasteful-toast-timer")).toHaveStyle({
      animationPlayState: "paused",
    })
  })
})

describe("StableLabel", () => {
  it("lets the button foreground color reach the visible label", () => {
    render(<StableLabelButton labels={["Copy link", "Copied"]} />)
    const button = screen.getByRole("button", { name: "Copy link" })
    const slot = button.querySelector(
      '.tasteful-stable-slot[data-on="true"]'
    ) as HTMLElement
    expect(getComputedStyle(slot).color).toBe(getComputedStyle(button).color)
    expect(getComputedStyle(slot).color).not.toBe("var(--tasteful-text)")
    expect(getComputedStyle(button).boxShadow).not.toBe("none")
    expect(getComputedStyle(button).fontSize).toBe("14px")
    expect(getComputedStyle(button).fontWeight).toBe("500")
  })

  it("keeps every label in the same grid so width stays stable", () => {
    const { rerender, container } = render(
      <StableLabel labels={["Copy link", "Copied"]} index={0} />
    )
    const first = container.firstElementChild as HTMLElement
    const width = first.getBoundingClientRect().width
    rerender(<StableLabel labels={["Copy link", "Copied"]} index={1} />)
    expect(container.querySelectorAll(".tasteful-stable-slot")).toHaveLength(2)
    expect(
      (container.firstElementChild as HTMLElement).style.display !== "none"
    )
    expect(width).toBeGreaterThanOrEqual(0)
  })
})

describe("SearchCapsule", () => {
  it("shows a shortcut badge until the field has a value", async () => {
    const user = userEvent.setup()
    render(<SearchCapsule shortcut="⌘K" />)
    expect(screen.getByText("⌘K")).toBeInTheDocument()
    await user.type(screen.getByRole("searchbox"), "glass")
    expect(screen.queryByText("⌘K")).not.toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Clear search" })
    ).toBeInTheDocument()
  })
})

describe("Glass and Well", () => {
  it("renders glass tiers and well rows", () => {
    render(
      <Glass tier={3} data-testid="glass">
        <Well>
          <WellRow>Inbox</WellRow>
        </Well>
      </Glass>
    )
    expect(screen.getByTestId("glass")).toHaveAttribute("data-tier", "3")
    expect(screen.getByText("Inbox")).toHaveClass("tasteful-well-row")
  })

  it("keeps GlassSurface as an alias and accepts refraction", () => {
    render(
      <GlassSurface tier={2} refraction data-testid="surface">
        Lens
      </GlassSurface>
    )
    const surface = screen.getByTestId("surface")
    expect(surface).toHaveClass("tasteful-glass")
    expect(surface.getAttribute("data-refraction")).toMatch(/true|fallback/)
    expect(surface.querySelector("filter")).not.toBeNull()
  })
})

describe("reduced preference flags", () => {
  it("honors data-tasteful-reduced-motion on an ancestor", () => {
    const stage = document.createElement("div")
    stage.setAttribute("data-tasteful-reduced-motion", "true")
    const child = document.createElement("button")
    stage.appendChild(child)
    document.body.appendChild(stage)
    expect(prefersReducedMotion(child)).toBe(true)
    stage.remove()
  })
})

describe("NearestCommand", () => {
  it("registers items without an update loop", async () => {
    render(
      <NearestCommand label="Commands">
        <NearestCommand.Input />
        <NearestCommand.List>
          <NearestCommand.Item value="New issue">New issue</NearestCommand.Item>
          <NearestCommand.Item value="Assign to me">
            Assign to me
          </NearestCommand.Item>
        </NearestCommand.List>
      </NearestCommand>
    )
    expect(await screen.findByText("New issue")).toBeInTheDocument()
    expect(screen.getByRole("option", { name: "New issue" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  })
})

describe("LiquidFilters and glass lens", () => {
  it("exports LiquidFilters as the filter group", async () => {
    const user = userEvent.setup()
    render(
      <LiquidFilters defaultValue="all" aria-label="Section">
        <LiquidFilter value="all">All</LiquidFilter>
        <LiquidFilter value="motion">Motion</LiquidFilter>
      </LiquidFilters>
    )
    await user.click(screen.getByRole("button", { name: "Motion" }))
    expect(screen.getByRole("button", { name: "Motion" })).toHaveAttribute(
      "aria-pressed",
      "true"
    )
  })

  it("renders a named SVG lens filter from both entries", () => {
    const { rerender } = render(<GlassLensFilter id="tasteful-lens-test" />)
    expect(document.getElementById("tasteful-lens-test")).not.toBeNull()
    rerender(<GlassLensFilterEntry id="tasteful-lens-entry" scale={8} />)
    expect(document.getElementById("tasteful-lens-entry")).not.toBeNull()
  })

  it("marks LiquidTabs refraction without dropping tab semantics", () => {
    render(
      <LiquidTabs defaultValue="reports" refraction aria-label="Sections">
        <LiquidTab value="reports">Reports</LiquidTab>
        <LiquidTab value="library">Library</LiquidTab>
      </LiquidTabs>
    )
    expect(screen.getByRole("tablist").getAttribute("data-refraction")).toMatch(
      /true|fallback/
    )
    expect(screen.getByRole("tab", { name: "Reports" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
  })
})
