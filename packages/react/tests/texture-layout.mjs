/**
 * Toggle textures in headless Chrome and assert host bounding boxes stay put.
 */
import { spawnSync } from "node:child_process"
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const tokens = readFileSync(join(root, "src/styles/tokens.css"), "utf8")
const styles = readFileSync(join(root, "src/styles/styles.css"), "utf8")
const tiles = readFileSync(join(root, "src/styles/textures-tiles.css"), "utf8")
const textures = readFileSync(join(root, "src/styles/textures.css"), "utf8")

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
${tokens}
${styles.replace('@import "./textures-tiles.css";', tiles).replace('@import "./textures.css";', textures)}
body { margin: 24px; }
.row { display: flex; gap: 16px; align-items: flex-start; }
</style>
</head>
<body>
  <div class="row">
    <div id="card-plain" class="tasteful-card">Specimen plate</div>
    <div id="card-grain" class="tasteful-card" data-texture="grain" data-texture-intensity="medium" data-texture-density="50">
      <span class="tasteful-texture-layer" aria-hidden="true"></span>
      Specimen plate
    </div>
  </div>
  <div class="row" style="margin-top:16px">
    <button id="press-plain" class="tasteful-press tasteful-focusable">Press</button>
    <button id="press-emboss" class="tasteful-press tasteful-focusable" data-texture="emboss" data-texture-density="50">Press</button>
  </div>
  <div class="row" style="margin-top:16px">
    <div id="well-plain" class="tasteful-well">Well</div>
    <div id="well-grain" class="tasteful-well" data-texture="grain" data-texture-density="50">
      <span class="tasteful-texture-layer" aria-hidden="true"></span>
      Well
    </div>
  </div>
  <script>
    const ids = ["card-plain","card-grain","press-plain","press-emboss","well-plain","well-grain"]
    const box = Object.fromEntries(ids.map((id) => {
      const r = document.getElementById(id).getBoundingClientRect()
      return [id, { w: r.width, h: r.height }]
    }))
    document.title = JSON.stringify(box)
  </script>
</body>
</html>`

const dir = mkdtempSync(join(tmpdir(), "tasteful-texture-"))
const file = join(dir, "layout.html")
writeFileSync(file, html)

const chrome = process.env.CHROME || "google-chrome"
const profile = mkdtempSync(join(tmpdir(), "tasteful-chrome-"))
const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    `--user-data-dir=${profile}`,
    "--virtual-time-budget=2000",
    "--dump-dom",
    `file://${file}`,
  ],
  { encoding: "utf8", timeout: 20000 }
)

if (result.status !== 0) {
  console.error(result.stderr || result.stdout)
  process.exit(result.status ?? 1)
}

const match = result.stdout.match(/<title>([^<]*)<\/title>/)
if (!match) {
  console.error("missing measurement title")
  process.exit(1)
}
const box = JSON.parse(match[1].replace(/&quot;/g, '"'))
const pairs = [
  ["card-plain", "card-grain"],
  ["press-plain", "press-emboss"],
  ["well-plain", "well-grain"],
]
let failed = false
for (const [a, b] of pairs) {
  const dw = Math.abs(box[a].w - box[b].w)
  const dh = Math.abs(box[a].h - box[b].h)
  if (dw > 0.5 || dh > 0.5) {
    console.error(`${a} vs ${b} drifted`, box[a], box[b])
    failed = true
  } else {
    console.log(`${a} vs ${b} stable`, box[a])
  }
}
process.exit(failed ? 1 : 0)
