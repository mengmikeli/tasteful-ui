import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const distDir = join(dirname(fileURLToPath(import.meta.url)), "..", "dist")
for (const file of ["index.js", "glass-lens.js", "theme.js", "motion.js", "shaders.js"]) {
  const dist = join(distDir, file)
  const source = readFileSync(dist, "utf8")
  if (!source.startsWith('"use client"') && !source.startsWith("'use client'")) {
    writeFileSync(dist, `"use client";\n${source}`)
  }
}
