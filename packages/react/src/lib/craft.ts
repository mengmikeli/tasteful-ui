export function prefersReducedMotion(from?: Element | null) {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true
  }
  if (typeof document === "undefined") return false
  if (from?.closest('[data-tasteful-reduced-motion="true"]')) return true
  if (document.documentElement.getAttribute("data-tasteful-reduced-motion") === "true") {
    return true
  }
  if (document.body?.getAttribute("data-tasteful-reduced-motion") === "true") {
    return true
  }
  return false
}

/** Rubber-band damping for a drag in the disallowed direction. */
export function dampSwipe(distance: number, limit = 24, k = 1.4) {
  const magnitude = Math.abs(distance)
  return -limit * (1 - 1 / ((magnitude / limit) * k + 1))
}

export type LandedOrigin = {
  x: "left" | "right"
  y: "top" | "bottom"
  flippedAbove: boolean
  label: string
}

/** Read transform-origin from the box that actually landed after collision handling. */
export function originFromLandedBox(
  trigger: DOMRect,
  content: DOMRect
): LandedOrigin {
  const flippedAbove = content.bottom <= trigger.top + 1
  const anchorOnRight =
    trigger.left + trigger.width / 2 > content.left + content.width / 2
  const x = anchorOnRight ? "right" : "left"
  const y = flippedAbove ? "bottom" : "top"
  return {
    x,
    y,
    flippedAbove,
    label: `${y} ${x}${flippedAbove ? " (flipped above the trigger)" : ""}`,
  }
}

export function applyOrigin(el: HTMLElement, origin: LandedOrigin) {
  el.style.setProperty("--ox", origin.x === "right" ? "100%" : "0%")
  el.style.setProperty("--oy", origin.y === "bottom" ? "100%" : "0%")
  el.style.transformOrigin = `${origin.x} ${origin.y}`
}

type Point = { x: number; y: number }

function pointInTriangle(p: Point, a: Point, b: Point, c: Point) {
  const area = (p1: Point, p2: Point, p3: Point) =>
    (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y)) / 2
  const areaAll = Math.abs(area(a, b, c))
  const areaSum =
    Math.abs(area(p, b, c)) + Math.abs(area(a, p, c)) + Math.abs(area(a, b, p))
  return Math.abs(areaAll - areaSum) < 0.75
}

/** Invisible diagonal-safe triangle from the last pointer point to the hover card. */
export function pointerInSafeBridge(point: Point, from: Point, card: DOMRect) {
  const corners: Point[] = [
    { x: card.left, y: card.top },
    { x: card.right, y: card.top },
    { x: card.left, y: card.bottom },
    { x: card.right, y: card.bottom },
  ]
  const nearest = [...corners].sort(
    (a, b) =>
      (a.x - from.x) ** 2 +
      (a.y - from.y) ** 2 -
      ((b.x - from.x) ** 2 + (b.y - from.y) ** 2)
  )
  return (
    pointInTriangle(point, from, nearest[0], nearest[1]) ||
    pointInTriangle(point, from, nearest[0], nearest[2])
  )
}
