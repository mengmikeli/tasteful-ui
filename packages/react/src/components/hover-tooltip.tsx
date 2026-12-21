"use client"

import * as React from "react"
import {
  HoverCard as HoverCardPrimitive,
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card"
import {
  Tooltip as TooltipPrimitive,
  TooltipContent as TooltipContentPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from "@ui-sdk/react/tooltip"

import { pointerInSafeBridge } from "../lib/craft"
import { cn } from "../lib/cn"
import { composeRefs } from "../lib/refs"

type HoverContextValue = {
  open: boolean
  setOpen: (open: boolean, details?: unknown) => void
  triggerRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
  safeBridge: boolean
}

const HoverContext = React.createContext<HoverContextValue | null>(null)

function useHoverCard() {
  const ctx = React.useContext(HoverContext)
  if (!ctx) throw new Error("HoverCard parts must be used within HoverCard.Root")
  return ctx
}

export type SafeHoverCardRootProps = React.ComponentProps<
  typeof HoverCardPrimitive
> & {
  safeBridge?: boolean
}

function SafeHoverCardRoot({
  children,
  safeBridge = true,
  open: openProp,
  defaultOpen,
  onOpenChange,
  ...props
}: SafeHoverCardRootProps) {
  const [uncontrolled, setUncontrolled] = React.useState(Boolean(defaultOpen))
  const open = openProp ?? uncontrolled
  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)
  const lastPoint = React.useRef({ x: 0, y: 0 })
  const closeTimer = React.useRef(0)

  const setOpen = React.useCallback(
    (next: boolean, details?: unknown) => {
      if (openProp === undefined) setUncontrolled(next)
      onOpenChange?.(next, details as never)
    },
    [onOpenChange, openProp]
  )

  React.useEffect(() => {
    if (!safeBridge) return
    function onMove(event: PointerEvent) {
      lastPoint.current = { x: event.clientX, y: event.clientY }
      if (!open) return
      const card = contentRef.current?.getBoundingClientRect()
      const triggerBox = triggerRef.current?.getBoundingClientRect()
      if (!card || !triggerBox) return
      const overCard =
        event.clientX >= card.left &&
        event.clientX <= card.right &&
        event.clientY >= card.top &&
        event.clientY <= card.bottom
      const overTrigger =
        event.clientX >= triggerBox.left &&
        event.clientX <= triggerBox.right &&
        event.clientY >= triggerBox.top &&
        event.clientY <= triggerBox.bottom
      if (overCard || overTrigger) {
        window.clearTimeout(closeTimer.current)
        return
      }
      const from = {
        x: (triggerBox.left + triggerBox.right) / 2,
        y: triggerBox.bottom,
      }
      if (pointerInSafeBridge(lastPoint.current, from, card)) {
        window.clearTimeout(closeTimer.current)
        return
      }
      window.clearTimeout(closeTimer.current)
      closeTimer.current = window.setTimeout(() => setOpen(false), 80)
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [open, safeBridge, setOpen])

  return (
    <HoverContext.Provider
      value={{ open, setOpen, triggerRef, contentRef, safeBridge }}
    >
      <HoverCardPrimitive
        open={open}
        onOpenChange={setOpen}
        delay={200}
        closeDelay={safeBridge ? 180 : 0}
        {...props}
      >
        {children}
      </HoverCardPrimitive>
    </HoverContext.Provider>
  )
}

const SafeHoverCardTrigger: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof HoverCardTriggerPrimitive> &
    React.RefAttributes<HTMLAnchorElement>
> = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<typeof HoverCardTriggerPrimitive>
>(function SafeHoverCardTrigger(props, ref) {
  const { triggerRef } = useHoverCard()
  return (
    <HoverCardTriggerPrimitive
      ref={composeRefs(triggerRef as React.Ref<HTMLAnchorElement>, ref)}
      {...props}
    />
  )
})

const SafeHoverCardContent: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof HoverCardContentPrimitive> &
    React.RefAttributes<HTMLDivElement>
> = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof HoverCardContentPrimitive>
>(function SafeHoverCardContent({ className, ...props }, ref) {
  const { contentRef } = useHoverCard()
  return (
    <HoverCardContentPrimitive
      ref={composeRefs(contentRef, ref)}
      className={cn("tasteful-hover-card-content tasteful-hover-card", className)}
      sideOffset={12}
      {...props}
    />
  )
})

const HoverCard: typeof SafeHoverCardRoot & {
  Root: typeof SafeHoverCardRoot
  Trigger: typeof SafeHoverCardTrigger
  Content: typeof SafeHoverCardContent
} = Object.assign(SafeHoverCardRoot, {
  Root: SafeHoverCardRoot,
  Trigger: SafeHoverCardTrigger,
  Content: SafeHoverCardContent,
})

type TooltipProviderValue = {
  delay: number
  skipDelay: number
}

const TooltipProviderContext = React.createContext<TooltipProviderValue>({
  delay: 500,
  skipDelay: 300,
})

function TooltipProvider({
  delay = 500,
  skipDelay = 300,
  children,
}: {
  delay?: number
  skipDelay?: number
  children: React.ReactNode
}) {
  return (
    <TooltipProviderContext.Provider value={{ delay, skipDelay }}>
      {children}
    </TooltipProviderContext.Provider>
  )
}

function InstantTooltip({
  delay,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive>) {
  const ctx = React.useContext(TooltipProviderContext)
  return (
    <TooltipPrimitive delay={delay ?? ctx.delay} {...props}>
      {children}
    </TooltipPrimitive>
  )
}

const InstantTooltipTrigger: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof TooltipTriggerPrimitive> &
    React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof TooltipTriggerPrimitive>
>(function InstantTooltipTrigger(props, ref) {
  return <TooltipTriggerPrimitive ref={ref} {...props} />
})

const InstantTooltipContent: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof TooltipContentPrimitive> &
    React.RefAttributes<HTMLDivElement>
> = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof TooltipContentPrimitive>
>(function InstantTooltipContent({ className, ...props }, ref) {
  return (
    <TooltipContentPrimitive
      ref={ref}
      className={cn("tasteful-tooltip-content tasteful-tooltip", className)}
      {...props}
    />
  )
})

const Tooltip: typeof InstantTooltip & {
  Provider: typeof TooltipProvider
  Trigger: typeof InstantTooltipTrigger
  Content: typeof InstantTooltipContent
} = Object.assign(InstantTooltip, {
  Provider: TooltipProvider,
  Trigger: InstantTooltipTrigger,
  Content: InstantTooltipContent,
})

export {
  HoverCard,
  SafeHoverCardRoot,
  SafeHoverCardTrigger,
  SafeHoverCardContent,
  Tooltip,
  TooltipProvider,
  InstantTooltip,
  InstantTooltipTrigger,
  InstantTooltipContent,
}
export { HoverCard as SafeHoverCard }
