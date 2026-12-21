import {
  canUseDom,
  prefersFinePointer,
  prefersReducedMotion,
} from "./media"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function sheenAllowed(el: HTMLElement, pointerType?: string) {
  if (!canUseDom()) return false
  if (pointerType === "touch") return false
  if (!prefersFinePointer()) return false
  if (prefersReducedMotion(el)) return false
  return true
}

/** Pointer-reactive catch-light. Updates CSS vars; never drives layout. */
export function bindPointerSheen(el: HTMLElement): () => void {
  let frame = 0
  let fade = 0
  let opacity = 0

  const paint = (x: number, y: number, nextOpacity: number) => {
    opacity = nextOpacity
    el.style.setProperty("--tasteful-sheen-x", `${x.toFixed(2)}%`)
    el.style.setProperty("--tasteful-sheen-y", `${y.toFixed(2)}%`)
    el.style.setProperty("--tasteful-sheen-opacity", nextOpacity.toFixed(3))
  }

  const fadeTo = (target: number) => {
    window.cancelAnimationFrame(fade)
    if (prefersReducedMotion(el)) {
      paint(50, 18, 0)
      return
    }
    const start = opacity
    const started = performance.now()
    const duration = target > start ? 180 : 240
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration)
      const eased = 1 - (1 - t) ** 3
      const currentX = Number.parseFloat(
        el.style.getPropertyValue("--tasteful-sheen-x") || "50"
      )
      const currentY = Number.parseFloat(
        el.style.getPropertyValue("--tasteful-sheen-y") || "18"
      )
      paint(currentX, currentY, start + (target - start) * eased)
      if (t < 1) fade = window.requestAnimationFrame(tick)
    }
    fade = window.requestAnimationFrame(tick)
  }

  const onMove = (event: PointerEvent) => {
    if (!sheenAllowed(el, event.pointerType)) {
      paint(50, 18, 0)
      return
    }
    const rect = el.getBoundingClientRect()
    if (rect.width < 1 || rect.height < 1) return
    const x = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100)
    const y = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100)
    window.cancelAnimationFrame(frame)
    frame = window.requestAnimationFrame(() => {
      window.cancelAnimationFrame(fade)
      paint(x, y, 1)
    })
  }

  const onEnter = (event: PointerEvent) => {
    if (!sheenAllowed(el, event.pointerType)) return
    fadeTo(1)
  }

  const onLeave = () => {
    window.cancelAnimationFrame(frame)
    fadeTo(0)
  }

  el.addEventListener("pointerenter", onEnter)
  el.addEventListener("pointermove", onMove)
  el.addEventListener("pointerleave", onLeave)
  el.addEventListener("pointercancel", onLeave)

  return () => {
    window.cancelAnimationFrame(frame)
    window.cancelAnimationFrame(fade)
    el.removeEventListener("pointerenter", onEnter)
    el.removeEventListener("pointermove", onMove)
    el.removeEventListener("pointerleave", onLeave)
    el.removeEventListener("pointercancel", onLeave)
    el.style.removeProperty("--tasteful-sheen-x")
    el.style.removeProperty("--tasteful-sheen-y")
    el.style.removeProperty("--tasteful-sheen-opacity")
  }
}
