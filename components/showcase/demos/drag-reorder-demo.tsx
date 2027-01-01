"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import { Button } from "@/components/ui/button"
import { ReorderList, type ReorderListItem } from "@tasteful-ui/react/motion"

const START: ReorderListItem[] = [
  { id: "inbox", label: "Inbox" },
  { id: "drafts", label: "Drafts" },
  { id: "archive", label: "Archive" },
  { id: "spam", label: "Spam" },
]

function move(items: ReorderListItem[], index: number, dir: -1 | 1) {
  const next = index + dir
  if (next < 0 || next >= items.length) return items
  const copy = [...items]
  const [picked] = copy.splice(index, 1)
  copy.splice(next, 0, picked)
  return copy
}

function DragReorderDemo() {
  const [stock, setStock] = React.useState(START)
  const [tasteful, setTasteful] = React.useState(START)

  return (
    <>
      <CompareGrid>
        <Panel label="Stock" hint="nudge with buttons only">
          <p className="tasteful-compare-lead">
            Use Up or Down to move a row one step.
          </p>
          <ol className="flex flex-col gap-2">
            {stock.map((item, index) => (
              <li
                key={item.id}
                className="flex h-8 items-center justify-between rounded-lg border px-3 text-sm"
              >
                <span>{item.label}</span>
                <span className="flex gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    disabled={index === 0}
                    onClick={() => setStock((value) => move(value, index, -1))}
                  >
                    Up
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    disabled={index === stock.length - 1}
                    onClick={() => setStock((value) => move(value, index, 1))}
                  >
                    Down
                  </Button>
                </span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel label="Tasteful" hint="drag, layout spring, keyboard grab">
          <ReorderList items={tasteful} onReorder={setTasteful} />
        </Panel>
      </CompareGrid>
      <CompareNote>
        Stock can only step one place at a time. Tasteful follows the pointer,
        springs neighbours into the gap, and still works from the keyboard.
      </CompareNote>
      <AgentInspector
        craftState={{
          stock: stock.map((item) => item.id).join(","),
          tasteful: tasteful.map((item) => item.id).join(","),
        }}
      />
    </>
  )
}

export { DragReorderDemo }
