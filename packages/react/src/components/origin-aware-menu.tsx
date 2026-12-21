"use client"

import * as React from "react"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@ui-sdk/react/menu"

import { applyOrigin, originFromLandedBox } from "../lib/craft"
import { cn } from "../lib/cn"
import { composeRefs } from "../lib/refs"

type MenuContextValue = {
  triggerRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLDivElement | null>
  syncOrigin: () => void
}

const OriginMenuContext = React.createContext<MenuContextValue | null>(null)

function useOriginMenu() {
  const ctx = React.useContext(OriginMenuContext)
  if (!ctx) {
    throw new Error("OriginAwareMenu parts must be used within Root")
  }
  return ctx
}

export type OriginAwareMenuRootProps = React.ComponentProps<typeof Menu>

function OriginAwareMenuRoot({
  children,
  onOpenChange,
  ...props
}: OriginAwareMenuRootProps) {
  const triggerRef = React.useRef<HTMLElement | null>(null)
  const contentRef = React.useRef<HTMLDivElement | null>(null)

  const syncOrigin = React.useCallback(() => {
    const triggerEl = triggerRef.current
    const contentEl = contentRef.current
    if (!triggerEl || !contentEl) return
    const origin = originFromLandedBox(
      triggerEl.getBoundingClientRect(),
      contentEl.getBoundingClientRect()
    )
    applyOrigin(contentEl, origin)
  }, [])

  return (
    <OriginMenuContext.Provider value={{ triggerRef, contentRef, syncOrigin }}>
      <Menu
        {...props}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details)
          if (!open) return
          syncOrigin()
          if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(syncOrigin)
          }
        }}
      >
        {children}
      </Menu>
    </OriginMenuContext.Provider>
  )
}

const OriginAwareMenuTrigger: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof MenuTrigger> &
    React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof MenuTrigger>
>(function OriginAwareMenuTrigger({ ...props }, ref) {
  const { triggerRef } = useOriginMenu()
  return (
    <MenuTrigger
      ref={composeRefs(triggerRef as React.Ref<HTMLButtonElement>, ref)}
      {...props}
    />
  )
})

const OriginAwareMenuContent: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof MenuContent> &
    React.RefAttributes<HTMLDivElement>
> = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof MenuContent>
>(function OriginAwareMenuContent({ className, ...props }, ref) {
  const { contentRef } = useOriginMenu()
  return (
    <MenuContent
      ref={composeRefs(contentRef, ref)}
      className={cn("tasteful-menu-content tasteful-menu", className)}
      {...props}
    />
  )
})

const OriginAwareMenuItem: React.ForwardRefExoticComponent<
  React.ComponentPropsWithoutRef<typeof MenuItem> & {
    destructive?: boolean
  } & React.RefAttributes<HTMLDivElement>
> = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof MenuItem> & { destructive?: boolean }
>(function OriginAwareMenuItem(
  { className, destructive, ...props },
  ref
) {
  return (
    <MenuItem
      ref={ref}
      destructive={destructive}
      data-destructive={destructive ? "true" : undefined}
      className={cn("tasteful-menu-item", className)}
      {...props}
    />
  )
})

const OriginAwareMenu: typeof OriginAwareMenuRoot & {
  Root: typeof OriginAwareMenuRoot
  Trigger: typeof OriginAwareMenuTrigger
  Content: typeof OriginAwareMenuContent
  Item: typeof OriginAwareMenuItem
} = Object.assign(OriginAwareMenuRoot, {
  Root: OriginAwareMenuRoot,
  Trigger: OriginAwareMenuTrigger,
  Content: OriginAwareMenuContent,
  Item: OriginAwareMenuItem,
})

export type OriginAwarePopoverRootProps = OriginAwareMenuRootProps
const OriginAwarePopover: typeof OriginAwareMenu = OriginAwareMenu

export {
  OriginAwareMenu,
  OriginAwareMenuRoot,
  OriginAwareMenuTrigger,
  OriginAwareMenuContent,
  OriginAwareMenuItem,
  OriginAwarePopover,
}
