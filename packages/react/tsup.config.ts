import { defineConfig } from "tsup"

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "glass-lens": "src/glass-lens.ts",
    theme: "src/theme.ts",
    motion: "src/motion.ts",
    shaders: "src/shaders.ts",
  },
  format: ["esm"],
  dts: false,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "@ui-sdk/core",
    "@ui-sdk/react",
    "lucide-react",
    "chroma-js",
    "motion",
    "motion/react",
    "@paper-design/shaders-react",
  ],
  banner: {
    js: '"use client";',
  },
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    }
  },
})
