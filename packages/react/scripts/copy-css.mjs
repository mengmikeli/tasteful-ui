import { copyFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = dirname(fileURLToPath(import.meta.url))
const pkg = join(root, "..")
const dist = join(pkg, "dist")

mkdirSync(dist, { recursive: true })
copyFileSync(join(pkg, "src/styles/tokens.css"), join(dist, "tokens.css"))
copyFileSync(join(pkg, "src/styles/styles.css"), join(dist, "styles.css"))
copyFileSync(
  join(pkg, "src/styles/textures-tiles.css"),
  join(dist, "textures-tiles.css")
)
copyFileSync(join(pkg, "src/styles/textures.css"), join(dist, "textures.css"))
