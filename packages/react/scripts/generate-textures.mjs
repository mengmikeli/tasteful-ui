/**
 * Seeded static texture tiles for tasteful-ui.
 * Density stops change the pattern itself: more hatch lines, bigger
 * halftone dots, denser dither — not only opacity.
 */
import { writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const STOPS = [10, 30, 50, 70, 90]

const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]
const BAYER_8 = [
  [0, 32, 8, 40, 2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44, 4, 36, 14, 46, 6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47, 7, 39, 13, 45, 5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
]

function svgUrl(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

function mulberry32(seed) {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function grainSvg(seed) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><filter id="g" x="0" y="0" width="128" height="128" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${seed}" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g0"/><feComponentTransfer in="g0"><feFuncR type="linear" slope="1.85" intercept="-0.38"/><feFuncG type="linear" slope="1.85" intercept="-0.38"/><feFuncB type="linear" slope="1.85" intercept="-0.38"/></feComponentTransfer></filter><rect width="128" height="128" filter="url(#g)"/></svg>`
}

function metalSvg(seed) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="64" viewBox="0 0 160 64"><filter id="m" x="0" y="0" width="160" height="64" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.78" numOctaves="3" seed="${seed}" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="saturate" values="0"/></filter><rect width="160" height="64" filter="url(#m)"/></svg>`
}

function ditherSvg(matrix, ink, paper, threshold) {
  const size = matrix.length
  const max = size * size
  let rects = ""
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const on = matrix[y][x] / max < threshold
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${on ? ink : paper}"/>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${rects}</svg>`
}

function stippleSvg(seed, density) {
  const rand = mulberry32(seed)
  const count = Math.round(8 + density * 70)
  let dots = ""
  for (let i = 0; i < count; i++) {
    const x = (rand() * 64).toFixed(2)
    const y = (rand() * 64).toFixed(2)
    const r = (0.45 + rand() * 0.55).toFixed(2)
    dots += `<circle cx="${x}" cy="${y}" r="${r}" fill="#141414"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">${dots}</svg>`
}

function contourSvg(density) {
  const lines = Math.round(2 + density * 8)
  let paths = ""
  for (let i = 0; i < lines; i++) {
    const y = 6 + (i * 52) / Math.max(1, lines - 1)
    const amp = 2.2 + (i % 3) * 0.6
    paths += `<path d="M0 ${y.toFixed(1)} C 16 ${(y - amp).toFixed(1)}, 32 ${(y + amp).toFixed(1)}, 48 ${y.toFixed(1)} S 80 ${(y - amp).toFixed(1)}, 96 ${y.toFixed(1)}" fill="none" stroke="#141414" stroke-width="0.8"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64" viewBox="0 0 96 64">${paths}</svg>`
}

function engraveSvg(density) {
  const gap = 9 - density * 5
  const weight = 0.45 + density * 1.1
  let lines = ""
  for (let y = gap / 2; y < 64; y += gap) {
    const wobble = 0.6 + density * 0.5
    lines += `<path d="M0 ${y.toFixed(2)} Q 16 ${(y - wobble).toFixed(2)}, 32 ${y.toFixed(2)} T 64 ${y.toFixed(2)}" fill="none" stroke="#141414" stroke-width="${weight.toFixed(2)}"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">${lines}</svg>`
}

const vars = []
vars.push(`  --tasteful-grain-tile: ${svgUrl(grainSvg(23))};`)
vars.push(`  --tasteful-metal-tile: ${svgUrl(metalSvg(11))};`)

for (const stop of STOPS) {
  const d = stop / 100
  const bayer = stop >= 70 ? BAYER_8 : BAYER_4
  vars.push(
    `  --tasteful-dither-${stop}: ${svgUrl(ditherSvg(bayer, "#141414", "transparent", 0.12 + d * 0.7))};`
  )
  vars.push(
    `  --tasteful-dither-cover-${stop}: ${svgUrl(ditherSvg(bayer, "#c8f542", "#0a0a0a", 0.18 + d * 0.62))};`
  )
  vars.push(`  --tasteful-stipple-${stop}: ${svgUrl(stippleSvg(41 + stop, d))};`)
  vars.push(`  --tasteful-contour-${stop}: ${svgUrl(contourSvg(d))};`)
  vars.push(`  --tasteful-engrave-${stop}: ${svgUrl(engraveSvg(d))};`)
}

const lightDither = STOPS.map(
  (stop) =>
    `  --tasteful-dither-${stop}: ${svgUrl(
      ditherSvg(stop >= 70 ? BAYER_8 : BAYER_4, "#141414", "transparent", 0.12 + (stop / 100) * 0.7)
    )};`
).join("\n")

const darkOverrides = STOPS.map(
  (stop) =>
    `  --tasteful-dither-${stop}: ${svgUrl(
      ditherSvg(stop >= 70 ? BAYER_8 : BAYER_4, "#f5f5f5", "transparent", 0.12 + (stop / 100) * 0.7)
    )};`
).join("\n")

const out = `/* Generated by scripts/generate-textures.mjs. Seeded static tiles. */
:root,
.tasteful-theme,
[data-tasteful-theme="studio"],
.tasteful-studio,
.dark,
[data-tasteful-theme="ink"],
.tasteful-ink {
${vars.join("\n")}
}

.dark,
[data-tasteful-theme="ink"],
.tasteful-ink {
${darkOverrides}
}

.dark [data-tasteful-theme="studio"],
.dark .tasteful-studio {
${lightDither}
}
`

const dest = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src/styles/textures-tiles.css"
)
writeFileSync(dest, out)
console.log("wrote", dest)
