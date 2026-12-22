"use client"

import * as React from "react"
import { createTypeahead, isTypeaheadKey } from "@ui-sdk/core"

import { cn } from "../lib/cn"

type CommandContextValue = {
  query: string
  setQuery: (value: string) => void
  index: number
  setIndex: (value: number | ((current: number) => number)) => void
  register: (id: string, label: string) => void
  unregister: (id: string) => void
  items: { id: string; label: string }[]
  listRef: React.RefObject<HTMLDivElement | null>
  inputRef: React.RefObject<HTMLInputElement | null>
  setInputNode: (node: HTMLInputElement | null) => void
  setListNode: (node: HTMLDivElement | null) => void
  mode: "nearest" | "start"
  label: string
}

const CommandContext = React.createContext<CommandContextValue | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandContext)
  if (!ctx) throw new Error("Command parts must be used within Command.Root")
  return ctx
}

export type NearestCommandRootProps = React.HTMLAttributes<HTMLDivElement> & {
  mode?: "nearest" | "start"
  label?: string
}

const NearestCommandRoot = React.forwardRef<
  HTMLDivElement,
  NearestCommandRootProps
>(function NearestCommandRoot(
  { mode = "nearest", label = "Commands", className, children, ...props },
  ref
) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [index, setIndex] = React.useState(0)
  const [items, setItems] = React.useState<{ id: string; label: string }[]>([])
  const pointerMoved = React.useRef(false)
  const typeahead = React.useMemo(() => createTypeahead(), [])

  const register = React.useCallback((id: string, itemLabel: string) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        if (existing.label === itemLabel) return current
        return current.map((item) =>
          item.id === id ? { ...item, label: itemLabel } : item
        )
      }
      return [...current, { id, label: itemLabel }]
    })
  }, [])

  const unregister = React.useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }, [])

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((item) => item.label.toLowerCase().includes(q))
  }, [items, query])

  const reveal = React.useCallback(
    (next: number) => {
      const row = listRef.current?.querySelector<HTMLElement>(
        `[data-index="${next}"]`
      )
      if (!row) return
      if (mode === "nearest") row.scrollIntoView({ block: "nearest" })
      else row.scrollIntoView()
    },
    [mode]
  )

  const move = React.useCallback(
    (delta: number) => {
      if (!visible.length) return
      setIndex((current) => {
        const next = (current + delta + visible.length) % visible.length
        if (typeof requestAnimationFrame === "function") {
          requestAnimationFrame(() => reveal(next))
        }
        return next
      })
    },
    [reveal, visible.length]
  )

  const value = React.useMemo(
    () => ({
      query,
      setQuery: (next: string) => {
        setQuery(next)
        setIndex(0)
        listRef.current?.scrollTo({ top: 0 })
      },
      index,
      setIndex,
      register,
      unregister,
      items: visible,
      listRef,
      inputRef,
      setInputNode: (node: HTMLInputElement | null) => {
        inputRef.current = node
      },
      setListNode: (node: HTMLDivElement | null) => {
        listRef.current = node
      },
      mode,
      label,
    }),
    [index, label, mode, query, register, unregister, visible]
  )

  return (
    <CommandContext.Provider value={value}>
      <div
        ref={ref}
        className={cn("tasteful-command", className)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault()
            pointerMoved.current = false
            move(1)
          } else if (event.key === "ArrowUp") {
            event.preventDefault()
            pointerMoved.current = false
            move(-1)
          } else if (
            isTypeaheadKey(event.nativeEvent) &&
            !query &&
            event.target === listRef.current
          ) {
            const match = typeahead(
              event.key,
              visible.map((item) => item.label),
              index
            )
            if (match >= 0) {
              event.preventDefault()
              setIndex(match)
              reveal(match)
            }
          }
        }}
        {...props}
      >
        {children}
      </div>
    </CommandContext.Provider>
  )
})

const NearestCommandInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function NearestCommandInput({ className, onChange, ...props }, ref) {
  const ctx = useCommand()
  return (
    <input
      ref={(node) => {
        ctx.setInputNode(node)
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      value={ctx.query}
      onChange={(event) => {
        ctx.setQuery(event.target.value)
        onChange?.(event)
      }}
      placeholder={props.placeholder ?? "Type a command or search…"}
      aria-label={props["aria-label"] ?? ctx.label}
      aria-activedescendant={
        ctx.items[ctx.index] ? ctx.items[ctx.index].id : undefined
      }
      className={cn("tasteful-command-input", className)}
      {...props}
    />
  )
})

const NearestCommandList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function NearestCommandList({ className, children, ...props }, ref) {
  const ctx = useCommand()
  return (
    <div
      ref={(node) => {
        ctx.setListNode(node)
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      role="listbox"
      aria-label={ctx.label}
      tabIndex={0}
      className={cn("tasteful-command-list", className)}
      {...props}
    >
      {children}
    </div>
  )
})

export type NearestCommandItemProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: string
  disabled?: boolean
}

const NearestCommandItem = React.forwardRef<
  HTMLDivElement,
  NearestCommandItemProps
>(function NearestCommandItem(
  { value, className, children, onClick, ...props },
  ref
) {
  const ctx = useCommand()
  const id = React.useId()
  const label =
    value ?? (typeof children === "string" ? children : String(children ?? ""))
  const index = ctx.items.findIndex((item) => item.id === id)
  const selected = index === ctx.index && index >= 0
  const hidden =
    ctx.query.trim() !== "" &&
    !label.toLowerCase().includes(ctx.query.trim().toLowerCase())

  const { register, unregister } = ctx

  React.useEffect(() => {
    register(id, label)
    return () => unregister(id)
  }, [register, unregister, id, label])

  if (hidden) return null

  return (
    <div
      ref={ref}
      id={id}
      role="option"
      data-index={index}
      aria-selected={selected}
      className={cn("tasteful-command-item", className)}
      onMouseDown={(event) => {
        event.preventDefault()
        if (index >= 0) ctx.setIndex(index)
        ctx.inputRef.current?.focus()
      }}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
})

function NearestCommandEmpty({
  className,
  children = "No results",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = useCommand()
  if (ctx.items.length > 0) return null
  return (
    <div className={cn("tasteful-command-empty", className)} {...props}>
      {children}
    </div>
  )
}

const NearestCommand = Object.assign(NearestCommandRoot, {
  Root: NearestCommandRoot,
  Input: NearestCommandInput,
  List: NearestCommandList,
  Item: NearestCommandItem,
  Empty: NearestCommandEmpty,
})

export {
  NearestCommand,
  NearestCommandRoot,
  NearestCommandInput,
  NearestCommandList,
  NearestCommandItem,
  NearestCommandEmpty,
}
