#!/usr/bin/env node
/**
 * Assert every texture follows its host shape.
 *
 * Usage:
 *   BASE_URL=http://localhost:3000 node scripts/check-texture-shape.mjs
 *
 * Checks the Textures page and every component page at 1440 and 375,
 * in light and dark. On the Textures page it walks every texture and
 * intensity. A layer or press ::before must match the host border box
 * within 0.5px, and computed radii and corner-shape must match the host.
 * Pressed and focused controls are measured again. Corner pixels are
 * compared with the texture hidden so a gap shows up as an unchanged corner.
 */
import puppeteer from "puppeteer-core"

const BASE = process.env.BASE_URL ?? "http://localhost:3000"
const TOLERANCE = 0.5
const WIDTHS = [1440, 375]
const THEMES = ["light", "dark"]
const TEXTURES = [
  "Grain",
  "Dither",
  "Halftone",
  "Metal",
  "Emboss",
  "Scanline",
  "Hatch",
  "Stipple",
  "Contour",
  "Engrave",
]
const INTENSITIES = ["subtle", "medium", "bold"]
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
    ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"].find(
      Boolean
    )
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

async function clickNamed(page, name) {
  const buttons = await page.$$("button")
  for (const button of buttons) {
    const text = await button.evaluate((el) => el.textContent?.trim() ?? "")
    if (text === name) {
      await button.evaluate((el) => {
        el.scrollIntoView({ block: "center" })
        el.click()
      })
      return
    }
  }
  throw new Error(`missing control ${name}`)
}

async function measureHosts(page) {
  return page.evaluate(() => {
    const radius = (style) => [
      style.borderTopLeftRadius,
      style.borderTopRightRadius,
      style.borderBottomRightRadius,
      style.borderBottomLeftRadius,
    ]

    const hosts = [...document.querySelectorAll("[data-texture]")].flatMap(
      (node) => {
        if (node.classList.contains("tasteful-search")) {
          const input = node.querySelector(".tasteful-search-input")
          return input ? [{ host: input, kind: "background", owner: node }] : []
        }
        if (node.matches(".tasteful-press")) {
          return [{ host: node, kind: "before", owner: node }]
        }
        return [{ host: node, kind: "layer", owner: node }]
      }
    )

    return hosts.map(({ host, kind, owner }) => {
      const hostStyle = getComputedStyle(host)
      const hostRect = host.getBoundingClientRect()
      const box = {
        top: hostRect.top,
        left: hostRect.left,
        width: hostRect.width,
        height: hostRect.height,
      }
      let layer = null
      if (kind === "layer") {
        const node = host.querySelector(":scope > .tasteful-texture-layer")
        if (node) {
          const rect = node.getBoundingClientRect()
          const style = getComputedStyle(node)
          layer = {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
            radius: radius(style),
            corner: style.cornerShape,
          }
        }
      } else if (kind === "before") {
        const style = getComputedStyle(host, "::before")
        layer = {
          top: box.top,
          left: box.left,
          width: Number.parseFloat(style.width),
          height: Number.parseFloat(style.height),
          radius: radius(style),
          corner: style.cornerShape,
          content: style.content,
        }
      } else {
        layer = {
          top: box.top,
          left: box.left,
          width: box.width,
          height: box.height,
          radius: radius(hostStyle),
          corner: hostStyle.cornerShape,
          image: hostStyle.backgroundImage,
          clip: hostStyle.backgroundClip,
        }
      }

      return {
        kind,
        texture: owner.getAttribute("data-texture"),
        intensity: owner.getAttribute("data-texture-intensity"),
        label: `${host.className || host.tagName}:${owner.getAttribute("data-texture")}`,
        host: {
          ...box,
          offsetWidth: host.offsetWidth,
          offsetHeight: host.offsetHeight,
          radius: radius(hostStyle),
          corner: hostStyle.cornerShape,
          overflow: hostStyle.overflow,
        },
        layer,
      }
    })
  })
}

function checkHosts(label, hosts, failures) {
  if (hosts.length === 0) return 0
  for (const host of hosts) {
    if (!host.layer) {
      failures.push(`${label}: ${host.label} has no texture layer`)
      continue
    }
    if (host.kind === "before" && host.layer.content === "none") {
      failures.push(`${label}: ${host.label} press texture ::before is missing`)
    }
    if (host.kind === "background") {
      if (!host.layer.image || host.layer.image === "none") {
        failures.push(`${label}: ${host.label} search texture background is missing`)
      }
      if (!String(host.layer.clip).includes("border-box")) {
        failures.push(
          `${label}: ${host.label} search texture clip is ${host.layer.clip}`
        )
      }
    } else if (host.kind === "layer") {
      const pairs = [
        ["left", host.layer.left, host.host.left],
        ["top", host.layer.top, host.host.top],
        ["width", host.layer.width, host.host.width],
        ["height", host.layer.height, host.host.height],
      ]
      for (const [name, a, b] of pairs) {
        if (delta(a, b) > TOLERANCE) {
          failures.push(
            `${label}: ${host.label} layer ${name} ${a.toFixed(2)} vs host ${b.toFixed(2)}`
          )
        }
      }
    } else {
      if (delta(host.layer.width, host.host.offsetWidth) > TOLERANCE) {
        failures.push(
          `${label}: ${host.label} ::before width ${host.layer.width} vs host ${host.host.offsetWidth}`
        )
      }
      if (delta(host.layer.height, host.host.offsetHeight) > TOLERANCE) {
        failures.push(
          `${label}: ${host.label} ::before height ${host.layer.height} vs host ${host.host.offsetHeight}`
        )
      }
    }

    host.host.radius.forEach((value, index) => {
      if (host.layer.radius[index] !== value) {
        failures.push(
          `${label}: ${host.label} radius ${host.layer.radius[index]} vs host ${value}`
        )
      }
    })
    if (host.layer.corner !== host.host.corner) {
      failures.push(
        `${label}: ${host.label} corner-shape ${host.layer.corner} vs host ${host.host.corner}`
      )
    }
  }
  return hosts.length
}

async function sampleCorners(page, selector, label, failures) {
  const handle = await page.$(selector)
  if (!handle) {
    failures.push(`${label}: missing ${selector} for corner sample`)
    return
  }
  await handle.evaluate((node) => node.scrollIntoView({ block: "center" }))
  const shot = async () => handle.screenshot({ encoding: "base64" })
  const withTexture = await shot()
  await page.evaluate((sel) => {
    const host = document.querySelector(sel)
    host?.style.setProperty("--tasteful-texture-opacity", "0")
    host?.querySelectorAll(".tasteful-texture-layer").forEach((layer) => {
      layer.style.opacity = "0"
    })
    if (host?.matches(".tasteful-press")) {
      host.style.setProperty("--tasteful-shape-hide", "1")
    }
  }, selector)
  const hide = await page.addStyleTag({
    content: `
      ${selector}::before { opacity: 0 !important; }
      ${selector} { background-image: none !important; }
    `,
  })
  const withoutTexture = await shot()
  await hide.evaluate((node) => node.remove())
  await page.evaluate((sel) => {
    const host = document.querySelector(sel)
    host?.style.removeProperty("--tasteful-texture-opacity")
    host?.querySelectorAll(".tasteful-texture-layer").forEach((layer) => {
      layer.style.opacity = ""
    })
  }, selector)

  const result = await page.evaluate(
    async (onUrl, offUrl) => {
      const load = async (data) => {
        const img = new Image()
        img.src = "data:image/png;base64," + data
        await img.decode()
        const canvas = document.createElement("canvas")
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext("2d")
        ctx.drawImage(img, 0, 0)
        return ctx.getImageData(0, 0, img.width, img.height)
      }
      const on = await load(onUrl)
      const off = await load(offUrl)
      const diffAt = (x, y) => {
        const i = (y * on.width + x) * 4
        return (
          Math.abs(on.data[i] - off.data[i]) +
          Math.abs(on.data[i + 1] - off.data[i + 1]) +
          Math.abs(on.data[i + 2] - off.data[i + 2])
        )
      }
      const patch = (x0, y0) => {
        let sum = 0
        let count = 0
        for (let y = y0; y < y0 + 4; y += 1) {
          for (let x = x0; x < x0 + 4; x += 1) {
            if (x < 0 || y < 0 || x >= on.width || y >= on.height) continue
            sum += diffAt(x, y)
            count += 1
          }
        }
        return count ? sum / count : 0
      }
      const inset = Math.max(3, Math.round(Math.min(on.width, on.height) * 0.08))
      const corners = [
        patch(inset, inset),
        patch(on.width - inset - 4, inset),
        patch(inset, on.height - inset - 4),
        patch(on.width - inset - 4, on.height - inset - 4),
      ]
      let interior = 0
      for (let y = 6; y < on.height - 10; y += 6) {
        for (let x = 6; x < on.width - 10; x += 6) {
          interior = Math.max(interior, patch(x, y))
        }
      }
      return { corners, center: interior }
    },
    withTexture,
    withoutTexture
  )

  if (result.center < 2) {
    failures.push(`${label}: ${selector} texture did not change center pixels`)
    return
  }
  result.corners.forEach((value, index) => {
    if (value < 1.5) {
      failures.push(
        `${label}: ${selector} corner ${index} texture delta ${value.toFixed(2)} vs center ${result.center.toFixed(2)}`
      )
    }
  })
}

const browser = await puppeteer.launch({
  executablePath: chromePath(),
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu"],
})

const failures = []
let checked = 0

try {
  const page = await browser.newPage()
  page.setDefaultTimeout(30000)

  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      await page.setViewport({
        width,
        height: width < 500 ? 980 : 1100,
        deviceScaleFactor: 1,
      })

      for (const slug of SLUGS) {
        await page.goto(`${BASE}/components/${slug}`, {
          waitUntil: "networkidle0",
          timeout: 60000,
        })
        await setTheme(page, theme)
        await new Promise((resolve) => setTimeout(resolve, 150))
        const label = `${theme}@${width}:${slug}`
        checked += checkHosts(label, await measureHosts(page), failures)
      }

      await page.goto(`${BASE}/components/textures`, {
        waitUntil: "networkidle0",
        timeout: 60000,
      })
      await setTheme(page, theme)

      for (const texture of TEXTURES) {
        await clickNamed(page, texture)
        for (const intensity of INTENSITIES) {
          await clickNamed(page, intensity)
          await new Promise((resolve) => setTimeout(resolve, 40))
          const label = `${theme}@${width}:textures:${texture}:${intensity}`
          const hosts = await measureHosts(page)
          if (hosts.length < 8) {
            failures.push(`${label}: expected textured hosts, found ${hosts.length}`)
          }
          checked += checkHosts(label, hosts, failures)
        }
      }

      await clickNamed(page, "Dither")
      await clickNamed(page, "bold")
      const pixelLabel = `${theme}@${width}:textures:pixels`
      await sampleCorners(
        page,
        ".tasteful-compare .tasteful-card[data-texture]",
        pixelLabel,
        failures
      )
      await sampleCorners(page, ".tasteful-well[data-texture]", pixelLabel, failures)
      const coverMask = await page.addStyleTag({
        content: `
          .tasteful-shader-cover[data-texture="dither"] .tasteful-texture-layer {
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
        `,
      })
      await sampleCorners(
        page,
        ".tasteful-shader-cover[data-texture]",
        pixelLabel,
        failures
      )
      await coverMask.evaluate((node) => node.remove())
      await sampleCorners(
        page,
        ".tasteful-search-input",
        pixelLabel,
        failures
      )

      const press = await page.$(".tasteful-press[data-texture='metal']")
      if (!press) {
        failures.push(`${theme}@${width}:textures: missing textured press`)
      } else {
        await press.evaluate((node) => node.scrollIntoView({ block: "center" }))
        const box = await press.boundingBox()
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await page.mouse.down()
        await new Promise((resolve) => setTimeout(resolve, 420))
        const pressed = await page.evaluate(() => {
          const host = document.querySelector(".tasteful-press[data-texture='metal']")
          return host ? getComputedStyle(host).transform : "none"
        })
        if (!pressed || pressed === "none") {
          failures.push(`${theme}@${width}:textures: press transform did not start`)
        }
        checked += checkHosts(
          `${theme}@${width}:textures:pressed`,
          await measureHosts(page),
          failures
        )
        await sampleCorners(
          page,
          ".tasteful-press[data-texture='metal']",
          `${theme}@${width}:textures:pressed`,
          failures
        )
        await page.mouse.up()

        await press.focus()
        checked += checkHosts(
          `${theme}@${width}:textures:focus`,
          await measureHosts(page),
          failures
        )
      }
    }
  }
} finally {
  await browser.close()
}

if (failures.length) {
  console.error(`Texture shape failed (${failures.length}):`)
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`Texture shape passed: ${checked} hosts within ${TOLERANCE}px`)
