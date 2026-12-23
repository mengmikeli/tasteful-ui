"use client"

/*
 * Liquid selection pills. The two-edge spring model is original to this library.
 * The idea of a glass lens that travels between options and swells while it
 * moves comes from the tabs of Liquid Glass UI by Bilal Abdullah Gürşen
 * (https://github.com/bilalgursen/liquid-glass, MIT). No code was copied.
 */

import * as React from "react"

import { cn } from "../lib/cn"
import { observeResize, prefersReducedMotion } from "../lib/media"
import { bindPointerSheen } from "../lib/sheen"
import {
  liquidEngineState,
  sleepSpring,
  springAtRest,
  stepSpring,
  wakeSpring,
  type SpringState,
} from "../lib/spring"
import { GlassLensFilter, useGlassLens } from "./glass-lens"

const LEAD_ZETA = 0.64
const TRAIL_ZETA = 0.82
const TRAIL_RATIO = 0.6
const MAX_STRETCH = 1.55
const STRETCH_THIN = 0.22
const REST_PX = 0.1
const REST_V = 2

type LiquidKind = "tabs" | "links" | "filters"

type LiquidContextValue = {
  kind: LiquidKind
  variant: "glass" | "frosted"
  value: string
  setValue: (value: string) => void
  register: (value: string, node: HTMLElement | null) => void
}

const LiquidContext = React.createContext<LiquidContextValue | null>(null)

function useLiquid() {
  const ctx = React.useContext(LiquidContext)
  if (!ctx)
    throw new Error("Liquid parts must be used within a selection group")
  return ctx
}

export type LiquidSelectionGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  kind?: LiquidKind
  variant?: "glass" | "frosted"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  refraction?: boolean
  sheen?: boolean
}

const LiquidSelectionGroup = React.forwardRef<
  HTMLDivElement,
  LiquidSelectionGroupProps
>(function LiquidSelectionGroup(
  {
    kind = "tabs",
    variant = kind === "filters" ? "frosted" : "glass",
    value,
    defaultValue = "",
    onValueChange,
    refraction = false,
    sheen = true,
    className,
    children,
    ...props
  },
  ref
) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const pillRef = React.useRef<HTMLSpanElement>(null)
  const lens = useGlassLens(
    refraction,
    pillRef,
    variant === "frosted" ? "8px" : "10px",
    variant === "frosted" ? "140%" : "var(--tasteful-glass-saturate)",
    9
  )
  const items = React.useRef(new Map<string, HTMLElement>())
  const [itemCount, setItemCount] = React.useState(0)
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const current = value ?? uncontrolled
  const currentRef = React.useRef(current)
  const moveToCurrentRef = React.useRef<(jump: boolean) => void>(() => {})
  const measureRef = React.useRef<(node: HTMLElement) => void>(() => {})
  const readGeometryRef = React.useRef<
    () => {
      value: string
      boxW: number
      boxH: number
      itemW: number
      itemH: number
    } | null
  >(() => null)
  const selectionInFlightRef = React.useRef<() => boolean>(() => false)
  const placed = React.useRef(false)
  const geometry = React.useRef({
    value: "",
    boxW: 0,
    boxH: 0,
    itemW: 0,
    itemH: 0,
  })
  const springs = React.useRef({
    L: { x: 0, v: 0 } as SpringState,
    R: { x: 0, v: 0 } as SpringState,
    Y: { x: 0, v: 0 } as SpringState,
    Q: { x: 0, v: 0 } as SpringState,
    P: { x: 0, v: 0 } as SpringState,
    dir: 1,
    arrived: true,
    baseW: 0,
    baseH: 0,
    goal: { l: 0, r: 0, w: 0, h: 0, top: 0 },
    press: 0,
  })

  const setValue = React.useCallback(
    (next: string) => {
      if (value === undefined) setUncontrolled(next)
      onValueChange?.(next)
    },
    [onValueChange, value]
  )

  const register = React.useCallback(
    (itemValue: string, node: HTMLElement | null) => {
      if (node) items.current.set(itemValue, node)
      else items.current.delete(itemValue)
      setItemCount(items.current.size)
    },
    []
  )

  const paint = React.useCallback(() => {
    const pill = pillRef.current
    const s = springs.current
    if (!pill) return
    const w = Math.max(1, s.R.x - s.L.x)
    const stretch = w / Math.max(s.baseW, s.goal.w, 1)
    let sx = w / Math.max(s.baseW, 1)
    let sy = 1 - STRETCH_THIN * Math.max(0, stretch - 1)
    const q = Math.max(-1.2, Math.min(1.2, s.Q.x))
    sx *= 1 + 0.05 * q
    sy *= 1 - 0.1 * q
    const p = Math.max(-0.2, Math.min(1.2, s.P.x))
    sx *= 1 - 0.035 * p
    sy *= 1 - 0.09 * p
    const pw = Math.max(1, s.baseW * sx)
    const ph = Math.max(1, s.baseH * sy)
    const cx = s.L.x + (w - pw) / 2
    const py = s.Y.x + (s.baseH - ph) / 2
    pill.style.width = `${pw.toFixed(2)}px`
    pill.style.height = `${ph.toFixed(2)}px`
    pill.style.transform = `translate3d(${cx.toFixed(2)}px, ${py.toFixed(2)}px, 0)`
    pill.dataset.placed = placed.current ? "true" : "false"
    pill.dataset.stretch = stretch.toFixed(3)
  }, [])

  const measure = React.useCallback((node: HTMLElement) => {
    const box = boxRef.current
    const s = springs.current
    if (!box) return
    const br = node.getBoundingClientRect()
    const xr = box.getBoundingClientRect()
    s.goal.l = br.left - xr.left - box.clientLeft
    s.goal.w = br.width
    s.goal.top = br.top - xr.top - box.clientTop
    s.goal.h = br.height
    s.goal.r = s.goal.l + s.goal.w
  }, [])

  const snap = React.useCallback(() => {
    const s = springs.current
    s.L.x = s.goal.l
    s.R.x = s.goal.r
    s.Y.x = s.goal.top
    s.L.v = s.R.v = s.Y.v = s.Q.x = s.Q.v = s.P.x = s.P.v = 0
    s.baseW = s.goal.w
    s.baseH = s.goal.h
    s.arrived = true
    placed.current = s.goal.w > 0
    paint()
  }, [paint])

  const runner = React.useMemo(
    () => ({
      step(dt: number) {
        const s = springs.current
        const lead = s.dir > 0 ? s.R : s.L
        const trail = s.dir > 0 ? s.L : s.R
        const lg = s.dir > 0 ? s.goal.r : s.goal.l
        const tg = s.dir > 0 ? s.goal.l : s.goal.r
        const T = 0.52
        const wl = 4.6 / (LEAD_ZETA * T)
        const wt = wl * TRAIL_RATIO
        const steps = Math.ceil(dt / 0.008)
        const h = dt / steps
        const prevSide = Math.sign(lead.x - lg)
        for (let i = 0; i < steps; i++) {
          stepSpring(lead, lg, wl, s.arrived ? 1 : LEAD_ZETA, h)
          stepSpring(
            trail,
            tg,
            s.arrived ? wl : wt,
            s.arrived ? 1 : TRAIL_ZETA,
            h
          )
          stepSpring(s.Y, s.goal.top, wl, 0.8, h)
          stepSpring(s.Q, 0, 22, 0.5, h)
          stepSpring(s.P, s.press, 4.6 / (0.7 * 0.16), 0.7, h)
        }
        const maxW = Math.max(s.baseW, s.goal.w) * MAX_STRETCH
        const width = s.R.x - s.L.x
        if (width > maxW) {
          const extra = width - maxW
          if (s.dir > 0) s.L.x += extra
          else s.R.x -= extra
        }
        const side = Math.sign(lead.x - lg)
        if (!s.arrived && prevSide !== 0 && side !== prevSide) {
          s.arrived = true
          s.Q.v += Math.min(60, (Math.abs(lead.v) / Math.max(1, s.baseW)) * 10)
        }
        paint()
        const rest =
          Math.abs(s.L.x - s.goal.l) < REST_PX &&
          Math.abs(s.R.x - s.goal.r) < REST_PX &&
          Math.abs(s.L.v) < REST_V &&
          Math.abs(s.R.v) < REST_V &&
          Math.abs(s.Y.x - s.goal.top) < REST_PX &&
          springAtRest(s.Q, 0, 0.004) &&
          springAtRest(s.P, s.press, 0.004)
        if (rest) {
          s.L.x = s.goal.l
          s.R.x = s.goal.r
          s.Y.x = s.goal.top
          s.Q.x = 0
          s.P.x = s.press
          if (Math.abs(s.goal.w - s.baseW) > 0.5) {
            s.baseW = s.goal.w
            s.baseH = s.goal.h
          }
          paint()
        }
        return rest
      },
    }),
    [paint]
  )

  const readGeometry = React.useCallback(() => {
    const box = boxRef.current
    const node = items.current.get(currentRef.current)
    if (!box || !node) return null
    return {
      value: currentRef.current,
      boxW: box.clientWidth,
      boxH: box.clientHeight,
      itemW: node.offsetWidth,
      itemH: node.offsetHeight,
    }
  }, [])

  const rememberGeometry = React.useCallback(() => {
    const next = readGeometry()
    if (next) geometry.current = next
  }, [readGeometry])

  const selectionInFlight = React.useCallback(() => {
    const s = springs.current
    return (
      !s.arrived ||
      Math.abs(s.L.x - s.goal.l) >= REST_PX ||
      Math.abs(s.R.x - s.goal.r) >= REST_PX ||
      Math.abs(s.L.v) >= REST_V ||
      Math.abs(s.R.v) >= REST_V
    )
  }, [])

  const moveToCurrent = React.useCallback(
    (jump: boolean) => {
      const node = items.current.get(current)
      if (!node) {
        placed.current = false
        paint()
        return
      }
      measure(node)
      rememberGeometry()
      const s = springs.current
      if (
        jump ||
        !placed.current ||
        prefersReducedMotion(boxRef.current) ||
        (typeof document !== "undefined" &&
          document.visibilityState === "hidden")
      ) {
        snap()
        return
      }
      const toC = (s.goal.l + s.goal.r) / 2
      const fromC = (s.L.x + s.R.x) / 2
      if (
        Math.abs(toC - fromC) < 0.5 &&
        Math.abs(s.goal.w - (s.R.x - s.L.x)) < 0.5
      ) {
        return
      }
      s.dir = toC >= fromC ? 1 : -1
      s.arrived = false
      placed.current = true
      wakeSpring(runner)
    },
    [current, measure, paint, rememberGeometry, runner, snap]
  )

  React.useLayoutEffect(() => {
    currentRef.current = current
    moveToCurrentRef.current = moveToCurrent
    measureRef.current = measure
    readGeometryRef.current = readGeometry
    selectionInFlightRef.current = selectionInFlight
    moveToCurrent(!placed.current)
  }, [
    current,
    itemCount,
    measure,
    moveToCurrent,
    readGeometry,
    selectionInFlight,
  ])

  React.useEffect(() => {
    const box = boxRef.current
    if (!box || !sheen) return
    return bindPointerSheen(box)
  }, [sheen])

  React.useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const remeasure = () => {
      const next = readGeometryRef.current()
      if (!next) return
      const prev = geometry.current
      const boxChanged =
        Math.abs(next.boxW - prev.boxW) > 0.5 ||
        Math.abs(next.boxH - prev.boxH) > 0.5
      const sameItemResized =
        next.value === prev.value &&
        (Math.abs(next.itemW - prev.itemW) > 0.5 ||
          Math.abs(next.itemH - prev.itemH) > 0.5)
      geometry.current = next
      if (!boxChanged && !sameItemResized) return
      if (selectionInFlightRef.current()) {
        const node = items.current.get(currentRef.current)
        if (node) measureRef.current(node)
        return
      }
      moveToCurrentRef.current(true)
    }
    const stop = observeResize(box, remeasure)
    const onFonts = () => remeasure()
    const onVis = () => {
      if (document.visibilityState === "visible") remeasure()
    }
    document.fonts?.ready?.then(onFonts).catch(() => {})
    document.addEventListener("visibilitychange", onVis)
    window.addEventListener("resize", remeasure)
    return () => {
      stop()
      document.removeEventListener("visibilitychange", onVis)
      window.removeEventListener("resize", remeasure)
      sleepSpring(runner)
    }
  }, [runner])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (kind !== "tabs") return
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"]
    if (!keys.includes(event.key)) return
    const nodes = [...items.current.values()]
    const index = nodes.findIndex((node) => node === document.activeElement)
    if (index < 0) return
    event.preventDefault()
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? nodes.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + nodes.length) %
            nodes.length
    const node = nodes[next]
    node?.focus()
    const nextValue = [...items.current.entries()].find(
      ([, el]) => el === node
    )?.[0]
    if (nextValue) setValue(nextValue)
  }

  const role =
    kind === "tabs" ? "tablist" : kind === "filters" ? "group" : "navigation"

  return (
    <LiquidContext.Provider
      value={{ kind, variant, value: current, setValue, register }}
    >
      <div
        ref={(node) => {
          boxRef.current = node
          if (typeof ref === "function") ref(node)
          else if (ref) ref.current = node
        }}
        role={role}
        data-variant={variant}
        data-sheen={sheen ? "true" : "false"}
        data-refraction={
          refraction ? (lens.active ? "true" : "fallback") : undefined
        }
        data-liquid-engine={liquidEngineState().running ? "running" : "idle"}
        className={cn("tasteful-liquid", className)}
        onKeyDown={onKeyDown}
        onPointerDown={() => {
          springs.current.press = 1
          if (!prefersReducedMotion(boxRef.current)) wakeSpring(runner)
        }}
        onPointerUp={() => {
          springs.current.press = 0
          if (!prefersReducedMotion(boxRef.current)) wakeSpring(runner)
        }}
        {...props}
      >
        {lens.requested ? (
          <GlassLensFilter id={lens.filterId} scale={lens.scale} />
        ) : null}
        <span
          ref={pillRef}
          className="tasteful-liquid-pill"
          aria-hidden="true"
        />
        {children}
      </div>
    </LiquidContext.Provider>
  )
})

export type LiquidItemProps = {
  value: string
  children?: React.ReactNode
  className?: string
  disabled?: boolean
}

function LiquidTab({ value, children, className, disabled }: LiquidItemProps) {
  const ctx = useLiquid()
  const selected = ctx.value === value
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      className={cn("tasteful-liquid-item tasteful-focusable", className)}
      ref={(node) => ctx.register(value, node)}
      onClick={() => ctx.setValue(value)}
    >
      {children}
    </button>
  )
}

function LiquidLink({
  value,
  href,
  children,
  className,
}: LiquidItemProps & { href: string }) {
  const ctx = useLiquid()
  const current = ctx.value === value
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn("tasteful-liquid-item tasteful-focusable", className)}
      ref={(node) => ctx.register(value, node)}
      onClick={() => ctx.setValue(value)}
    >
      {children}
    </a>
  )
}

function LiquidFilter({
  value,
  children,
  className,
  disabled,
}: LiquidItemProps) {
  const ctx = useLiquid()
  const pressed = ctx.value === value
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      className={cn("tasteful-liquid-item tasteful-focusable", className)}
      ref={(node) => ctx.register(value, node)}
      onClick={() => ctx.setValue(value)}
    >
      {children}
    </button>
  )
}

export type LiquidTabsProps = Omit<LiquidSelectionGroupProps, "kind"> & {
  items?: { value: string; label: React.ReactNode; href?: string }[]
}

function LiquidTabs({
  items,
  children,
  variant = "glass",
  ...props
}: LiquidTabsProps) {
  const kind = items?.some((item) => item.href) ? "links" : "tabs"
  return (
    <LiquidSelectionGroup kind={kind} variant={variant} {...props}>
      {items
        ? items.map((item) =>
            item.href ? (
              <LiquidLink key={item.value} value={item.value} href={item.href}>
                {item.label}
              </LiquidLink>
            ) : (
              <LiquidTab key={item.value} value={item.value}>
                {item.label}
              </LiquidTab>
            )
          )
        : children}
    </LiquidSelectionGroup>
  )
}

function LiquidFilterGroup({
  children,
  variant = "frosted",
  ...props
}: Omit<LiquidSelectionGroupProps, "kind">) {
  return (
    <LiquidSelectionGroup kind="filters" variant={variant} {...props}>
      {children}
    </LiquidSelectionGroup>
  )
}

const LiquidFilters = LiquidFilterGroup

export {
  LiquidSelectionGroup,
  LiquidTabs,
  LiquidFilterGroup,
  LiquidFilters,
  LiquidTab,
  LiquidLink,
  LiquidFilter,
}
