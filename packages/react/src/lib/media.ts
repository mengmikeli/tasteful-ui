export function canUseDom() {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

export function prefersReducedMotion() {
  if (!canUseDom() || typeof window.matchMedia !== "function") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function prefersFinePointer() {
  if (!canUseDom() || typeof window.matchMedia !== "function") return true
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches
}

export function observeResize(
  target: Element,
  onResize: () => void
): () => void {
  if (!canUseDom() || typeof ResizeObserver === "undefined") return () => {}
  const observer = new ResizeObserver(() => onResize())
  observer.observe(target)
  return () => observer.disconnect()
}
