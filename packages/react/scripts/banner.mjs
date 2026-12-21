import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "index.js")
const source = readFileSync(dist, "utf8")
if (!source.startsWith('"use client"') && !source.startsWith("'use client'")) {
  writeFileSync(dist, `"use client";\n${source}`)
}
