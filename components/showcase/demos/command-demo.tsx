"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { NearestCommand } from "@tasteful-ui/react"

const COMMANDS = [
  {
    group: "Issues",
    items: [
      { name: "New issue", key: "C" },
      { name: "Assign to me", key: "I" },
      { name: "Change status", key: "S" },
      { name: "Set priority", key: "P" },
      { name: "Add label", key: "L" },
      { name: "Set due date", key: "D" },
    ],
  },
  {
    group: "Issue",
    items: [
      { name: "Move to project", key: "P" },
      { name: "Copy issue link" },
      { name: "Copy branch name" },
      { name: "Duplicate", key: "D" },
      { name: "Subscribe", key: "S" },
      { name: "Snooze", key: "H" },
      { name: "Open in new tab" },
    ],
  },
  {
    group: "Workspace",
    items: [
      { name: "Go to inbox" },
      { name: "Go to my issues" },
      { name: "Go to projects" },
      { name: "Invite people" },
      { name: "Change theme" },
    ],
  },
]

const COMMAND_ITEMS = COMMANDS.flatMap((group) => group.items)

function StockCommandList() {
  const rootRef = React.useRef<HTMLDivElement>(null)

  const pinHighlightedRow = React.useCallback(() => {
    requestAnimationFrame(() => {
      rootRef.current
        ?.querySelector<HTMLElement>("[data-highlighted], [aria-selected=true]")
        ?.scrollIntoView()
    })
  }, [])

  return (
    <div
      ref={rootRef}
      className="flex h-[272px] flex-col overflow-hidden rounded-xl border"
    >
      <Command
        aria-label="Stock commands"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            pinHighlightedRow()
          }
        }}
      >
        <CommandInput placeholder="Type a command or search..." />
        <CommandList className="h-[230px] max-h-[230px]">
          {COMMAND_ITEMS.map((item) => (
            <CommandItem key={item.name} value={item.name}>
              <span>{item.name}</span>
              {item.key ? <CommandShortcut>{item.key}</CommandShortcut> : null}
            </CommandItem>
          ))}
          <CommandEmpty>No matching commands.</CommandEmpty>
        </CommandList>
      </Command>
    </div>
  )
}

function TastefulCommandList() {
  return (
    <NearestCommand
      mode="nearest"
      label="Tasteful commands"
      className="flex h-[272px] flex-col"
    >
      <NearestCommand.Input />
      <NearestCommand.List className="h-[230px] max-h-[230px]">
        {COMMAND_ITEMS.map((item) => (
          <NearestCommand.Item key={item.name} value={item.name}>
            <span>{item.name}</span>
            {item.key ? (
              <kbd className="ml-auto font-mono text-[11px] text-muted-foreground">
                {item.key}
              </kbd>
            ) : null}
          </NearestCommand.Item>
        ))}
        <NearestCommand.Empty />
      </NearestCommand.List>
    </NearestCommand>
  )
}

function CommandDemo() {
  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="scrollIntoView() pins the row">
          <StockCommandList />
        </Panel>
        <Panel label="Tasteful" hint="highlight moves, list stays">
          <TastefulCommandList />
        </Panel>
      </CompareGrid>
      <CompareNote>
        Focus a list, then use Arrow Up / Arrow Down. Tasteful scrolling uses
        createTypeahead from @ui-sdk/core.
      </CompareNote>
      <AgentInspector
        craftState={{ scroll: { stock: "start", tasteful: "nearest" } }}
      />
    </>
  )
}

export { CommandDemo }
