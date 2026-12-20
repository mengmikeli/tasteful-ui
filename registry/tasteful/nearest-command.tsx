"use client"

import * as React from "react"
import { createTypeahead, isTypeaheadKey } from "@ui-sdk/core"

import { cn } from "@/lib/utils"

export type CommandEntry = {
  group: string
  items: { name: string; key?: string }[]
}

type NearestCommandProps = {
  commands: CommandEntry[]
  mode?: "nearest" | "start"
  className?: string
  label?: string
}

function NearestCommand({
  commands,
  mode = "nearest",
  className,
  label = "Commands",
}: NearestCommandProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
  const [query, setQuery] = React.useState("")
  const [index, setIndex] = React.useState(0)
  const pointerMoved = React.useRef(false)
  const typeahead = React.useMemo(() => createTypeahead(), [])

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return commands
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.name.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [commands, query])

  const flat = React.useMemo(
    () => visible.flatMap((group) => group.items),
    [visible]
  )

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
      if (!flat.length) return
      setIndex((current) => {
        const next = (current + delta + flat.length) % flat.length
        requestAnimationFrame(() => reveal(next))
        return next
      })
    },
    [flat.length, reveal]
  )

  const onQueryChange = (value: string) => {
    setQuery(value)
    setIndex(0)
    listRef.current?.scrollTo({ top: 0 })
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-popover text-popover-foreground ring-1 ring-foreground/10",
        className
      )}
      onKeyDown={(event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault()
          pointerMoved.current = false
          move(1)
        } else if (event.key === "ArrowUp") {
          event.preventDefault()
          pointerMoved.current = false
          move(-1)
        }
      }}
    >
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault()
              event.stopPropagation()
              pointerMoved.current = false
              move(1)
            } else if (event.key === "ArrowUp") {
              event.preventDefault()
              event.stopPropagation()
              pointerMoved.current = false
              move(-1)
            } else if (isTypeaheadKey(event.nativeEvent) && !query) {
              const match = typeahead(
                event.key,
                flat.map((item) => item.name),
                index
              )
              if (match >= 0) {
                event.preventDefault()
                setIndex(match)
                requestAnimationFrame(() => reveal(match))
              }
            }
          }}
          placeholder="Type a command or search…"
          aria-label={label}
          aria-activedescendant={flat[index] ? `${label}-${index}` : undefined}
          className="h-8 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div
        ref={listRef}
        role="listbox"
        aria-label={label}
        tabIndex={0}
      className="h-64 overflow-y-auto p-1.5 [scroll-padding-block:6px] outline-none"
        onMouseMove={() => {
          pointerMoved.current = true
        }}
      >
        {visible.map((group) => (
          <div key={group.group}>
            <div className="px-2 py-1 text-xs text-muted-foreground">
              {group.group}
            </div>
            {group.items.map((item) => {
              const itemIndex = flat.findIndex((entry) => entry.name === item.name)
              const selected = itemIndex === index
              return (
                <div
                  key={item.name}
                  id={`${label}-${itemIndex}`}
                  role="option"
                  data-index={itemIndex}
                  aria-selected={selected}
                  className={cn(
                    "flex items-center rounded-lg px-2 py-1.5 text-sm",
                    selected && "bg-muted"
                  )}
                  onMouseDown={(event) => {
                    event.preventDefault()
                    setIndex(itemIndex)
                    inputRef.current?.focus()
                  }}
                  onMouseMove={() => {
                    if (pointerMoved.current) setIndex(itemIndex)
                  }}
                >
                  <span>{item.name}</span>
                  {item.key ? (
                    <kbd className="ml-auto rounded-md border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {item.key}
                    </kbd>
                  ) : null}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export { NearestCommand }
