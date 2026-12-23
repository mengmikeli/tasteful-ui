"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="inline-flex h-8 w-max max-w-full items-center gap-2 rounded-full border bg-muted/40 py-0 pr-1 pl-3">
      <code className="min-w-0 overflow-hidden font-mono text-xs text-ellipsis whitespace-nowrap md:min-w-max md:overflow-visible md:text-clip">
        {command}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        shape="pill"
        className="shrink-0"
        aria-label={copied ? "Copied" : "Copy install command"}
        onClick={async () => {
          await navigator.clipboard.writeText(command)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1400)
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}

export { CopyCommand }
