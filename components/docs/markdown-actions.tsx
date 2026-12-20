"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

function MarkdownActions({ href }: { href: string }) {
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={href}
        className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        View as Markdown
      </a>
      <Button
        type="button"
        variant="ghost"
        size="xs"
        onClick={async () => {
          const url = new URL(href, window.location.origin).toString()
          await navigator.clipboard.writeText(url)
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1400)
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? "Copied URL" : "Copy Markdown URL"}
      </Button>
    </div>
  )
}

export { MarkdownActions }
