export function canUseDom() {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

function hasDatasetFlag(
  from: Element | null | undefined,
  name: "data-tasteful-reduced-motion" | "data-tasteful-reduced-transparency"
) {
  if (!canUseDom()) return false
  if (from?.closest(`[${name}="true"]`)) return true
  if (document.documentElement.getAttribute(name) === "true") return true
  if (document.body?.getAttribute(name) === "true") return true
  return false
}

export function prefersReducedMotion(from?: Element | null) {
  if (
    canUseDom() &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return true
  }
  return hasDatasetFlag(from, "data-tasteful-reduced-motion")
}

export function subscribeReducedMotion(
  from: Element | null | undefined,
  onChange: () => void
) {
  if (!canUseDom()) return () => {}
  const media =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null
  media?.addEventListener("change", onChange)
  const observer = new MutationObserver(onChange)
  const roots = [
    document.documentElement,
    document.body,
    from?.closest("[data-tasteful-reduced-motion]"),
    from,
  ].filter((node): node is Element => Boolean(node))
  for (const node of roots) {
    observer.observe(node, {
      attributes: true,
      attributeFilter: ["data-tasteful-reduced-motion"],
    })
  }
  return () => {
    media?.removeEventListener("change", onChange)
    observer.disconnect()
  }
}

export function prefersReducedTransparency(from?: Element | null) {
  if (
    canUseDom() &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches
  ) {
    return true
  }
  return hasDatasetFlag(from, "data-tasteful-reduced-transparency")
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
