#!/usr/bin/env node
/**
 * Assert Stock vs Tasteful comparison geometry.
 *
 * Usage:
 *   BASE_URL=http://localhost:3000 node scripts/check-compare-geometry.mjs
 *
 * Checks header baselines, stage top offsets, and panel sizes within 0.5px
 * on the home spotlight, /components, and every component page.
 * 375px also runs with a coarse pointer so touch pill height cannot
 * stretch the Tasteful panel past Stock, including /components/press-spring.
 */
import puppeteer from "puppeteer-core"

const BASE = process.env.BASE_URL ?? "http://localhost:3000"
const TOLERANCE = 0.5
const WIDTHS = [1440, 1280, 1024, 375, 320]
const THEMES = ["light", "dark"]
const SLUGS = [
  "origin-aware-popover",
  "exit-faster-than-enter",
  "safe-hover-tooltip",
  "stable-label-swap",
  "hold-to-delete",
  "press-spring",
  "heart-toggle",
  "cmdk-highlight-nearest",
  "liquid-tabs",
  "drag-reorder",
  "toast-pause-friction",
  "glass-surfaces",
  "chrome-primitives",
  "shader-cover",
  "accent-theme",
  "textures",
]

function chromePath() {
  return (
    process.env.CHROME_PATH ??
    [
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
    ].find(Boolean)
  )
}

function delta(a, b) {
  return Math.abs(a - b)
}

async function setTheme(page, theme) {
  await page.evaluate((next) => {
    localStorage.setItem("theme", next)
    document.documentElement.classList.toggle("dark", next === "dark")
    document.documentElement.style.colorScheme = next
  }, theme)
}

async function measure(page) {
  return page.evaluate(() => {
    const box = (el) => {
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      return {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        bottom: r.bottom,
        padding: cs.padding,
        radius: cs.borderRadius,
        border: cs.borderTopWidth,
      }
    }

    return [...document.querySelectorAll("[data-compare-grid]")].map((grid) => {
      const panels = [
        ...grid.querySelectorAll(":scope > [data-compare-panel]"),
      ].map((panel) => {
        const header = panel.querySelector("[data-compare-header]")
        const title = panel.querySelector("[data-compare-title]")
        const caption = panel.querySelector("[data-compare-caption]")
        const stage = panel.querySelector("[data-compare-stage]")
        const footnote = panel.querySelector("[data-compare-footnote]")
        return {
          label: panel.getAttribute("data-compare-panel"),
          panel: box(panel),
          header: header ? box(header) : null,
          title: title ? box(title) : null,
          caption: caption ? box(caption) : null,
          stage: stage ? box(stage) : null,
          footnote: footnote ? box(footnote) : null,
          innerStages: [...panel.querySelectorAll(".tasteful-demo-stage")].map(
            (el) => box(el)
          ),
        }
      })
      return { panels }
    })
  })
}

function checkPair(pageLabel, pair) {
  const issues = []
  const [a, b] = pair
  if (!a || !b) {
    issues.push(`${pageLabel}: expected a Stock/Tasteful pair`)
    return issues
  }

  const stacked = delta(a.panel.top, b.panel.top) > 8
  const checks = [
    ["panel width", a.panel.width, b.panel.width],
    ["panel height", a.panel.height, b.panel.height],
    ["header height", a.header?.height, b.header?.height],
    [
      "title baseline offset",
      a.title.bottom - a.panel.top,
      b.title.bottom - b.panel.top,
    ],
    [
      "caption baseline offset",
      a.caption.bottom - a.panel.top,
      b.caption.bottom - b.panel.top,
    ],
    ["stage top offset", a.stage.top - a.panel.top, b.stage.top - b.panel.top],
  ]

  if (a.innerStages?.length || b.innerStages?.length) {
    if ((a.innerStages?.length ?? 0) !== (b.innerStages?.length ?? 0)) {
      issues.push(`${pageLabel}: inner stage count mismatch`)
    } else {
      a.innerStages.forEach((stage, index) => {
        const other = b.innerStages[index]
        checks.push(
          [`inner stage ${index} height`, stage.height, other.height],
          [
            `inner stage ${index} top offset`,
            stage.top - a.panel.top,
            other.top - b.panel.top,
          ]
        )
        if (!stacked) {
          checks.push([`inner stage ${index} top`, stage.top, other.top])
        }
      })
    }
  }

  if (!stacked) {
    checks.push(
      ["panel top", a.panel.top, b.panel.top],
      ["title baseline", a.title.bottom, b.title.bottom],
      ["caption baseline", a.caption.bottom, b.caption.bottom],
      ["stage top", a.stage.top, b.stage.top]
    )
    if (a.footnote?.height > 0 && b.footnote?.height > 0) {
      checks.push(["footnote top", a.footnote.top, b.footnote.top])
    }
  } else {
    const gap = b.panel.top - a.panel.bottom
    if (delta(gap, 16) > TOLERANCE) {
      issues.push(
        `${pageLabel}: stacked gap ${gap.toFixed(2)}px (expected 16px)`
      )
    }
    if (a.footnote?.height > 0 && b.footnote?.height > 0) {
      checks.push([
        "footnote offset",
        a.footnote.top - a.panel.top,
        b.footnote.top - b.panel.top,
      ])
    }
  }

  for (const [name, va, vb] of checks) {
    if (va == null || vb == null) {
      issues.push(`${pageLabel}: missing ${name}`)
      continue
    }
    if (delta(va, vb) > TOLERANCE) {
      issues.push(
        `${pageLabel}: ${name} ${va.toFixed(2)} vs ${vb.toFixed(2)} (Δ${delta(va, vb).toFixed(2)})`
      )
    }
  }

  for (const key of ["padding", "radius", "border"]) {
    if (a.panel[key] !== b.panel[key]) {
      issues.push(`${pageLabel}: ${key} ${a.panel[key]} vs ${b.panel[key]}`)
    }
  }

  return issues
}

async function waitForDemos(page) {
  await page.waitForFunction(
    () =>
      document.querySelector("[data-compare-grid]") ||
      document.querySelector("h1")?.textContent?.includes("Craft upgrades"),
    { timeout: 20000 }
  )
  await new Promise((resolve) => setTimeout(resolve, 200))
}

const browser = await puppeteer.launch({
  executablePath: chromePath(),
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
})

const failures = []
let comparisons = 0

try {
  const page = await browser.newPage()
  page.setDefaultTimeout(30000)

  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      await page.setViewport({
        width,
        height: width < 500 ? 900 : 1000,
        deviceScaleFactor: 1,
      })

      const routes = [
        { path: "/", name: "home" },
        { path: "/components", name: "components-index" },
        ...SLUGS.map((slug) => ({ path: `/components/${slug}`, name: slug })),
      ]

      for (const route of routes) {
        await page.goto(`${BASE}${route.path}`, {
          waitUntil: "networkidle0",
          timeout: 60000,
        })
        await setTheme(page, theme)
        await waitForDemos(page)

        const samples = []
        if (route.name === "home") {
          const stop = await page.$("button[aria-label='Next spotlight demo']")
          const auto = await page.$$("button")
          for (const button of auto) {
            const text = await button.evaluate((el) => el.textContent ?? "")
            if (text.includes("Auto-rotate on")) {
              await button.click()
              break
            }
          }
          const tabs = await page.$$("[role=tab]")
          for (let i = 0; i < tabs.length; i += 1) {
            await tabs[i].click()
            await waitForDemos(page)
            samples.push({
              label: `${theme}@${width}:home:${i}`,
              grids: await measure(page),
            })
          }
          void stop
        } else {
          samples.push({
            label: `${theme}@${width}:${route.name}`,
            grids: await measure(page),
          })
        }

        for (const sample of samples) {
          if (route.name === "components-index") {
            if (sample.grids.length !== 0) {
              failures.push(
                `${sample.label}: /components index should not invent comparison panels`
              )
            }
            continue
          }

          if (sample.grids.length === 0) {
            failures.push(`${sample.label}: no comparison grid`)
            continue
          }

          for (const [gridIndex, grid] of sample.grids.entries()) {
            if (grid.panels.length !== 2) {
              failures.push(
                `${sample.label}: grid ${gridIndex} has ${grid.panels.length} panels`
              )
              continue
            }
            comparisons += 1
            failures.push(
              ...checkPair(`${sample.label}#${gridIndex}`, grid.panels)
            )
          }
        }
      }
    }
  }

  for (const theme of THEMES) {
    await page.setViewport({
      width: 375,
      height: 900,
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    })
    await page.goto(`${BASE}/components/press-spring`, {
      waitUntil: "networkidle0",
      timeout: 60000,
    })
    await setTheme(page, theme)
    await waitForDemos(page)
    const coarse = await page.evaluate(
      () => matchMedia("(pointer: coarse)").matches
    )
    if (!coarse) {
      failures.push(`${theme}@375-coarse:press-spring: pointer is not coarse`)
    }
    const grids = await measure(page)
    if (grids.length === 0) {
      failures.push(`${theme}@375-coarse:press-spring: no comparison grid`)
    }
    for (const [gridIndex, grid] of grids.entries()) {
      if (grid.panels.length !== 2) {
        failures.push(
          `${theme}@375-coarse:press-spring: grid ${gridIndex} has ${grid.panels.length} panels`
        )
        continue
      }
      comparisons += 1
      failures.push(
        ...checkPair(
          `${theme}@375-coarse:press-spring#${gridIndex}`,
          grid.panels
        )
      )
    }
  }
} finally {
  await browser.close()
}

if (failures.length) {
  console.error(`Compare geometry failed (${failures.length}):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(
  `Compare geometry passed: ${comparisons} comparisons within ${TOLERANCE}px`
)
