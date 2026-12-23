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
        className="inline-flex h-8 items-center rounded-full px-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        View as Markdown
      </a>
      <Button
        type="button"
        variant="outline"
        size="sm"
        shape="pill"
        className="h-8"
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
