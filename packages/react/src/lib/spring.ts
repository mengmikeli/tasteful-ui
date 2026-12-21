export type SpringState = { x: number; v: number }

/** Analytic damped spring step. Mutates `s`. */
export function stepSpring(
  s: SpringState,
  target: number,
  omega: number,
  zeta: number,
  dt: number
) {
  const d = s.x - target
  if (zeta >= 0.9995) {
    const b = s.v + omega * d
    const e = Math.exp(-omega * dt)
    s.x = target + (d + b * dt) * e
    s.v = (s.v - omega * b * dt) * e
    return
  }
  const wd = omega * Math.sqrt(1 - zeta * zeta)
  const zo = zeta * omega
  const k = (s.v + zo * d) / wd
  const e = Math.exp(-zo * dt)
  const c = Math.cos(wd * dt)
  const n = Math.sin(wd * dt)
  s.x = target + e * (d * c + k * n)
  s.v = e * ((k * wd - zo * d) * c - (zo * k + d * wd) * n)
}

export function springAtRest(s: SpringState, target: number, eps: number) {
  return Math.abs(s.x - target) < eps && Math.abs(s.v) < eps * 12
}

type Tickable = {
  step: (dt: number) => boolean
}

const active = new Set<Tickable>()
let raf = 0
let last = 0
let hold = false

function frame(t: number) {
  const dt = Math.min(0.034, (t - last) / 1000 || 0.016)
  last = t
  if (hold) {
    raf = requestAnimationFrame(frame)
    return
  }
  for (const item of [...active]) {
    if (item.step(dt)) active.delete(item)
  }
  if (active.size === 0) {
    raf = 0
    return
  }
  raf = requestAnimationFrame(frame)
}

export function wakeSpring(item: Tickable) {
  if (typeof window === "undefined") return
  active.add(item)
  if (!raf) {
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }
}

export function sleepSpring(item: Tickable) {
  active.delete(item)
}

export function liquidEngineState() {
  return {
    running: active.size > 0,
    count: active.size,
    hold,
  }
}

export function holdLiquidEngine(next: boolean) {
  hold = next
}

export function advanceLiquidEngine(dt: number) {
  for (const item of [...active]) {
    if (item.step(dt)) active.delete(item)
  }
  return active.size === 0
}
