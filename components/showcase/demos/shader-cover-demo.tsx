"use client"

import * as React from "react"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import { ShaderCover } from "@tasteful-ui/react/shaders"

function ShaderCoverDemo() {
  const [variant, setVariant] = React.useState<"grain" | "metal">("grain")

  return (
    <>
      <CompareGrid>
        <Panel
          label="Stock"
          hint="flat gradient, no fallback story"
          toolbar={
            <span
              className="tasteful-compare-toolbar-slot"
              aria-hidden="true"
            />
          }
        >
          <div
            className="tasteful-compare-cover"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #0ea5e9)",
            }}
          >
            <p className="text-sm font-medium">Launch cover</p>
            <p className="text-xs text-white/80">A single CSS wash.</p>
          </div>
        </Panel>
        <Panel
          label="Tasteful"
          hint="lazy shader, still fallback"
          toolbar={
            <>
              <button
                type="button"
                className={
                  variant === "grain"
                    ? "h-8 rounded-full border border-foreground bg-foreground px-3 text-sm text-background"
                    : "h-8 rounded-full border px-3 text-sm"
                }
                aria-pressed={variant === "grain"}
                onClick={() => setVariant("grain")}
              >
                Grain
              </button>
              <button
                type="button"
                className={
                  variant === "metal"
                    ? "h-8 rounded-full border border-foreground bg-foreground px-3 text-sm text-background"
                    : "h-8 rounded-full border px-3 text-sm"
                }
                aria-pressed={variant === "metal"}
                onClick={() => setVariant("metal")}
              >
                Liquid metal
              </button>
            </>
          }
        >
          <ShaderCover variant={variant} accent="#c8f542">
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
              Cover 01
            </p>
            <p className="mt-1 text-sm font-medium">Taste, explained.</p>
          </ShaderCover>
        </Panel>
      </CompareGrid>
      <CompareNote>
        Tasteful paints a still wash first, then lazy-loads a pinned Paper
        Shader. Reduced motion keeps the still. Stock is a two-stop gradient
        with no reduced-motion or WebGL fallback.
      </CompareNote>
      <AgentInspector craftState={{ variant }} />
    </>
  )
}

export { ShaderCoverDemo }
