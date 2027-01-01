"use client"

import * as React from "react"

import { cn } from "../lib/cn"
import { prefersFinePointer, prefersReducedMotion } from "../lib/media"
import { textureDataAttrs, type TextureOwnProps } from "../lib/texture"
import { useResolvedTexture } from "./texture"
import {
  sleepSpring,
  springAtRest,
  stepSpring,
  wakeSpring,
  type SpringState,
} from "../lib/spring"

function usePressSpring(
  ref: React.RefObject<HTMLElement | null>,
  enabled = true
) {
  React.useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const P: SpringState = { x: 0, v: 0 }
    const H: SpringState = { x: 0, v: 0 }
    let pt = 0
    let ht = 0
    const paint = () => {
      const p = Math.max(-0.5, Math.min(1.2, P.x))
      const h = Math.max(-0.5, Math.min(1.5, H.x))
      if (Math.abs(p) < 0.0005 && Math.abs(h) < 0.0005) {
        el.style.transform = ""
        return
      }
      const swell = 1 + 0.03 * h
      el.style.transform = `scale(${(swell * (1 - 0.04 * p)).toFixed(4)}, ${(swell * (1 - 0.1 * p)).toFixed(4)})`
    }
    const runner = {
      step(dt: number) {
        const steps = Math.ceil(dt / 0.008)
        const h = dt / steps
        for (let i = 0; i < steps; i++) {
          stepSpring(P, pt, pt ? 4.6 / (0.7 * 0.16) : 28, pt ? 0.7 : 0.36, h)
          stepSpring(H, ht, 16, 0.42, h)
        }
        const rest = springAtRest(P, pt, 0.002) && springAtRest(H, ht, 0.002)
        if (rest) {
          P.x = pt
          P.v = 0
          H.x = ht
          H.v = 0
        }
        paint()
        return rest
      },
    }
    const press = (on: number) => {
      if (prefersReducedMotion(el)) return
      pt = on
      wakeSpring(runner)
    }
    const hover = (on: number) => {
      if (prefersReducedMotion(el) || !prefersFinePointer()) return
      ht = on
      wakeSpring(runner)
    }
    const down = (event: PointerEvent) => {
      if (event.button > 0) return
      press(1)
    }
    const up = () => press(0)
    const keyDown = (event: KeyboardEvent) => {
      if (event.repeat) return
      if (event.key === "Enter" || event.key === " ") press(1)
    }
    const keyUp = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") press(0)
    }
    const enter = () => hover(1)
    const leave = () => hover(0)
    el.addEventListener("pointerdown", down)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", up)
    el.addEventListener("keydown", keyDown)
    el.addEventListener("keyup", keyUp)
    el.addEventListener("pointerenter", enter)
    el.addEventListener("pointerleave", leave)
    return () => {
      el.removeEventListener("pointerdown", down)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", up)
      el.removeEventListener("keydown", keyDown)
      el.removeEventListener("keyup", keyUp)
      el.removeEventListener("pointerenter", enter)
      el.removeEventListener("pointerleave", leave)
      sleepSpring(runner)
    }
  }, [enabled, ref])
}

type AsChildProps = {
  asChild?: boolean
  children?: React.ReactNode
}

function mergePressProps(
  child: React.ReactElement<{ className?: string }>,
  className: string | undefined,
  ref: React.Ref<HTMLElement>,
  textureAttrs: ReturnType<typeof textureDataAttrs>
) {
  return React.cloneElement(child, {
    className: cn(
      "tasteful-press tasteful-focusable",
      className,
      child.props.className
    ),
    ref,
    ...textureAttrs,
  } as never)
}

export type PressSpringButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> & AsChildProps & TextureOwnProps

const PressSpringButton = React.forwardRef<
  HTMLButtonElement,
  PressSpringButtonProps
>(function PressSpringButton(
  {
    asChild,
    className,
    children,
    type = "button",
    texture,
    textureIntensity,
    textureDensity,
    ...props
  },
  forwardedRef
) {
  const innerRef = React.useRef<HTMLElement | null>(null)
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
  const textureAttrs = textureDataAttrs(resolved)
  usePressSpring(innerRef)
  const setRef = React.useCallback(
    (node: HTMLElement | null) => {
      innerRef.current = node
      if (typeof forwardedRef === "function") {
        forwardedRef(node as HTMLButtonElement)
      } else if (forwardedRef) {
        forwardedRef.current = node as HTMLButtonElement
      }
    },
    [forwardedRef]
  )

  if (asChild && React.isValidElement(children)) {
    return mergePressProps(
      children as React.ReactElement<{ className?: string }>,
      className,
      // eslint-disable-next-line react-hooks/refs -- asChild attaches the press ref
      setRef,
      textureAttrs
    )
  }

  return (
    <button
      ref={setRef as React.Ref<HTMLButtonElement>}
      type={type}
      className={cn("tasteful-press tasteful-focusable", className)}
      {...textureAttrs}
      {...props}
    >
      {children}
    </button>
  )
})

export type PressSpringLinkProps =
  React.AnchorHTMLAttributes<HTMLAnchorElement> & AsChildProps & TextureOwnProps

const PressSpringLink = React.forwardRef<
  HTMLAnchorElement,
  PressSpringLinkProps
>(function PressSpringLink(
  {
    asChild,
    className,
    children,
    texture,
    textureIntensity,
    textureDensity,
    ...props
  },
  forwardedRef
) {
  const innerRef = React.useRef<HTMLElement | null>(null)
  const resolved = useResolvedTexture(texture, textureIntensity, textureDensity)
  const textureAttrs = textureDataAttrs(resolved)
  usePressSpring(innerRef)
  const setRef = React.useCallback(
    (node: HTMLElement | null) => {
      innerRef.current = node
      if (typeof forwardedRef === "function") {
        forwardedRef(node as HTMLAnchorElement)
      } else if (forwardedRef) {
        forwardedRef.current = node as HTMLAnchorElement
      }
    },
    [forwardedRef]
  )
  if (asChild && React.isValidElement(children)) {
    return mergePressProps(
      children as React.ReactElement<{ className?: string }>,
      className,
      // eslint-disable-next-line react-hooks/refs -- asChild attaches the press ref
      setRef,
      textureAttrs
    )
  }
  return (
    <a
      ref={setRef as React.Ref<HTMLAnchorElement>}
      className={cn("tasteful-press tasteful-focusable", className)}
      {...textureAttrs}
      {...props}
    >
      {children}
    </a>
  )
})

export { PressSpringButton, PressSpringLink }
