"use client"

import * as React from "react"
import { createAgent } from "@ui-sdk/react/agent"
import type { AgentComponent } from "@ui-sdk/react/agent"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function AgentInspector({
  craftState,
}: {
  craftState?: Record<string, unknown>
}) {
  const [open, setOpen] = React.useState(false)
  const [snapshot, setSnapshot] = React.useState<AgentComponent[]>([])
  const [log, setLog] = React.useState("")
  const agentRef = React.useRef<ReturnType<typeof createAgent> | null>(null)

  React.useEffect(() => {
    agentRef.current = createAgent()
  }, [])

  const refresh = React.useCallback(() => {
    setSnapshot(agentRef.current?.snapshot() ?? [])
  }, [])

  React.useEffect(() => {
    if (!open) return
    refresh()
    const id = window.setInterval(refresh, 700)
    return () => window.clearInterval(id)
  }, [open, refresh])

  return (
    <div className="mt-4">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        shape="pill"
        className="h-8"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide Agent Inspector" : "Agent Inspector"}
      </Button>
      {open ? (
        <div className="mt-3 grid gap-3 rounded-xl border bg-muted/30 p-3 text-xs">
          {craftState ? (
            <div>
              <p className="mb-1 font-medium text-muted-foreground">
                Craft state
              </p>
              <pre className="overflow-auto rounded-lg bg-background p-2 font-mono">
                {JSON.stringify(craftState, null, 2)}
              </pre>
            </div>
          ) : null}
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <p className="font-medium text-muted-foreground">
                ui-sdk snapshot
              </p>
              <Button
                type="button"
                variant="outline"
                size="xs"
                shape="pill"
                onClick={refresh}
              >
                Refresh
              </Button>
            </div>
            <pre className="max-h-56 overflow-auto rounded-lg bg-background p-2 font-mono">
              {JSON.stringify(snapshot.slice(0, 12), null, 2)}
            </pre>
          </div>
          <div className="flex flex-wrap gap-2">
            {snapshot
              .filter((item) => item.actions?.length)
              .slice(0, 6)
              .map((item) => (
                <Button
                  key={item.ref}
                  type="button"
                  variant="outline"
                  size="xs"
                  shape="pill"
                  className={cn("max-w-full")}
                  onClick={async () => {
                    const action = item.actions[0]
                    const result = await agentRef.current?.act({
                      steps: [{ ref: item.ref, action }],
                    })
                    setLog(
                      result?.ok === false
                        ? (result.error?.message ?? "Action failed")
                        : `${item.label ?? item.ref} → ${action}`
                    )
                    refresh()
                  }}
                >
                  {item.label ?? item.component}: {item.actions[0]}
                </Button>
              ))}
          </div>
          {log ? <p className="text-muted-foreground">{log}</p> : null}
        </div>
      ) : null}
    </div>
  )
}

export { AgentInspector }
