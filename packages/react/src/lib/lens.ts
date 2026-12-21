import { canUseDom } from "./media"

const MAP_SIZE = 32
let cachedMap: string | null = null

function clampByte(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)))
}

/** Neutral-center, edge-weighted displacement map for a quiet lens warp. */
export function glassLensDisplacementMap() {
  if (cachedMap) return cachedMap
  const cells: string[] = []
  for (let y = 0; y < MAP_SIZE; y++) {
    for (let x = 0; x < MAP_SIZE; x++) {
      const u = (x + 0.5) / MAP_SIZE
      const v = (y + 0.5) / MAP_SIZE
      const dx = u - 0.5
      const dy = v - 0.5
      const edge = Math.max(Math.abs(dx), Math.abs(dy)) * 2
      const t = Math.max(0, (edge - 0.58) / 0.42) ** 1.35
      const nx = dx / Math.max(Math.abs(dx), Math.abs(dy), 0.0001)
      const ny = dy / Math.max(Math.abs(dx), Math.abs(dy), 0.0001)
      const r = clampByte(128 + nx * t * 78)
      const g = clampByte(128 + ny * t * 78)
      cells.push(
        `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="rgb(${r},${g},128)"/>`
      )
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${MAP_SIZE}" height="${MAP_SIZE}" viewBox="0 0 ${MAP_SIZE} ${MAP_SIZE}" shape-rendering="crispEdges">${cells.join("")}</svg>`
  cachedMap = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
  return cachedMap
}

export function supportsBackdropSvgFilter() {
  if (!canUseDom() || typeof CSS === "undefined" || !CSS.supports) return false
  return (
    CSS.supports("backdrop-filter", "url(#tasteful-lens)") ||
    CSS.supports("-webkit-backdrop-filter", "url(#tasteful-lens)")
  )
}

export function lensFilterValue(
  id: string,
  blur: string,
  saturate: string
) {
  return `url(#${id}) blur(${blur}) saturate(${saturate})`
}
