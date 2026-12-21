"use client"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import { CompareGrid, Panel } from "@/components/showcase/demo-section"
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

function CommandList({
  mode,
  label,
}: {
  mode: "nearest" | "start"
  label: string
}) {
  return (
    <NearestCommand mode={mode} label={label}>
      <NearestCommand.Input />
      <NearestCommand.List>
        {COMMANDS.flatMap((group) =>
          group.items.map((item) => (
            <NearestCommand.Item key={`${group.group}-${item.name}`} value={item.name}>
              <span>{item.name}</span>
              {item.key ? (
                <kbd className="ml-auto font-mono text-[11px] text-muted-foreground">
                  {item.key}
                </kbd>
              ) : null}
            </NearestCommand.Item>
          ))
        )}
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
          <CommandList mode="start" label="Stock commands" />
        </Panel>
        <Panel label="Tasteful" hint="highlight moves, list stays">
          <CommandList mode="nearest" label="Tasteful commands" />
        </Panel>
      </CompareGrid>
      <p className="mt-3 text-xs text-muted-foreground">
        Focus a list, then use Arrow Up / Arrow Down. Tasteful scrolling uses
        createTypeahead from @ui-sdk/core.
      </p>
      <AgentInspector
        craftState={{ scroll: { stock: "start", tasteful: "nearest" } }}
      />
    </>
  )
}

export { CommandDemo }
