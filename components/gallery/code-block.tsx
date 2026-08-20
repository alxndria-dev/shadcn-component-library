"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CheckIcon, CopyIcon } from "lucide-react"

function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = React.useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard API unavailable — nothing to fall back to.
    }
  }

  return (
    <div className={cn("group/code relative", className)}>
      <pre className="max-h-96 overflow-auto rounded-lg border border-border bg-muted/50 p-4 text-xs leading-relaxed text-foreground/90">
        <code>{code}</code>
      </pre>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        className="absolute top-2 right-2 bg-background opacity-0 transition-opacity group-hover/code:opacity-100 focus-visible:opacity-100"
        onClick={handleCopy}
        aria-label="Copy code"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </div>
  )
}

export { CodeBlock }
