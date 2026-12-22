"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="flex h-8 min-w-0 items-center gap-2 rounded-full border bg-muted/40 py-0 pr-1 pl-3">
      <code className="min-w-0 flex-1 truncate font-mono text-xs">
        {command}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        shape="pill"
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
