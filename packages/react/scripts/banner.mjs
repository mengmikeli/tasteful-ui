import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

// tsup/esbuild strip module-level directives while bundling. Stamp the client
// boundary onto the published entries after the bundle is written.
const clientEntries = ["index.js", "glass-lens.js", "motion.js", "shaders.js"]

const distDir = join(dirname(fileURLToPath(import.meta.url)), "..", "dist")
for (const file of clientEntries) {
  const dist = join(distDir, file)
  const source = readFileSync(dist, "utf8")
  if (
    !source.startsWith('"use client"') &&
    !source.startsWith("'use client'")
  ) {
    writeFileSync(dist, `"use client";\n${source}`)
  }
}
