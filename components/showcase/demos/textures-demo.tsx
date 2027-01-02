"use client"

import * as React from "react"
import {
  Glass,
  PressSpringButton,
  SearchCapsule,
  StatWell,
  SurfaceCard,
  TEXTURE_DENSITY_STOPS,
  Texture,
  Well,
  WellRow,
  type TextureIntensity,
  type TextureName,
} from "@tasteful-ui/react"
import { ShaderCover } from "@tasteful-ui/react/shaders"

import { AgentInspector } from "@/components/showcase/agent-inspector"
import {
  CompareGrid,
  CompareNote,
  Panel,
} from "@/components/showcase/demo-section"
import { DemoStages } from "@/components/showcase/demo-stage"

const SPECS: {
  index: string
  texture: Exclude<TextureName, "none">
  name: string
  ink: string
  mood: string
  bestFor: string
  madeWith: string
}[] = [
  {
    index: "01",
    texture: "grain",
    name: "Grain",
    ink: "Film black",
    mood: "Warm, tactile",
    bestFor: "Cards, quiet shells",
    madeWith: "Seeded fractal noise",
  },
  {
    index: "02",
    texture: "dither",
    name: "Dither",
    ink: "Obsidian / acid",
    mood: "Print, machine",
    bestFor: "Covers, one loud plate",
    madeWith: "Bayer 4×4 and 8×8",
  },
  {
    index: "03",
    texture: "halftone",
    name: "Halftone",
    ink: "Cinnabar",
    mood: "Retro, printed",
    bestFor: "Plates, posters",
    madeWith: "One radial-gradient grid",
  },
  {
    index: "04",
    texture: "metal",
    name: "Metal",
    ink: "Brushed steel",
    mood: "Cool, industrial",
    bestFor: "Secondary buttons",
    madeWith: "Stretched noise, static",
  },
  {
    index: "05",
    texture: "emboss",
    name: "Emboss",
    ink: "Edge light",
    mood: "Raised, physical",
    bestFor: "PressSpring, wells",
    madeWith: "Inset and outer shadows",
  },
  {
    index: "06",
    texture: "scanline",
    name: "Scanline",
    ink: "CRT ink",
    mood: "Quiet, technical",
    bestFor: "Narrow strips",
    madeWith: "Repeating lines, no flicker",
  },
  {
    index: "07",
    texture: "hatch",
    name: "Hatch",
    ink: "Galena",
    mood: "Workshop, marked",
    bestFor: "Disabled, loading strips",
    madeWith: "Diagonal, then cross hatch",
  },
  {
    index: "08",
    texture: "stipple",
    name: "Stipple",
    ink: "Opal dust",
    mood: "Drawn, airy",
    bestFor: "Soft plates",
    madeWith: "Seeded irregular dots",
  },
  {
    index: "09",
    texture: "contour",
    name: "Contour",
    ink: "Amethyst line",
    mood: "Mapped, calm",
    bestFor: "Wells, data plates",
    madeWith: "One curve family",
  },
  {
    index: "10",
    texture: "engrave",
    name: "Engrave",
    ink: "Jasper",
    mood: "Fine, official",
    bestFor: "Labels, wells",
    madeWith: "Swelling parallel lines",
  },
]

function Specimen({
  texture,
  density,
}: {
  texture: TextureName
  density: number
}) {
  return (
    <SurfaceCard
      texture={texture}
      textureDensity={density}
      className="tasteful-texture-specimen"
    >
      <p className="text-sm font-medium">Specimen plate</p>
      <p
        className="mt-1 text-sm"
        style={{ color: "var(--tasteful-text-muted)" }}
      >
        Same card, one material.
      </p>
    </SurfaceCard>
  )
}

function SpecCard({
  spec,
  density,
}: {
  spec: (typeof SPECS)[number]
  density: number
}) {
  return (
    <article className="tasteful-texture-spec">
      <header className="tasteful-texture-spec-head">
        <div>
          <h3>{spec.name}</h3>
          <p>{spec.ink}</p>
        </div>
        <span>{spec.index}</span>
      </header>
      <Specimen texture={spec.texture} density={density} />
      <dl className="tasteful-texture-spec-meta">
        <div>
          <dt>Mood</dt>
          <dd>{spec.mood}</dd>
        </div>
        <div>
          <dt>Best for</dt>
          <dd>{spec.bestFor}</dd>
        </div>
        <div>
          <dt>Made with</dt>
          <dd>{spec.madeWith}</dd>
        </div>
      </dl>
      <div className="tasteful-texture-ramp" aria-hidden="true">
        {TEXTURE_DENSITY_STOPS.map((stop) => (
          <div
            key={stop}
            className="tasteful-texture-ramp-stop"
            data-texture={spec.texture}
            data-texture-density={String(stop)}
          >
            <span className="tasteful-texture-layer" />
            <em>{stop}%</em>
          </div>
        ))}
      </div>
    </article>
  )
}

function TexturesDemo() {
  const [texture, setTexture] = React.useState<TextureName>("grain")
  const [intensity, setIntensity] =
    React.useState<TextureIntensity>("bold")
  const [isolated, setIsolated] = React.useState(true)
  const [animated, setAnimated] = React.useState(false)
  const [query, setQuery] = React.useState("")

  const tastefulToolbar = (
    <>
      <div className="tasteful-phase1-flags" role="group" aria-label="Texture">
        {SPECS.map((spec) => (
          <button
            key={spec.texture}
            type="button"
            className="tasteful-phase1-flag"
            aria-pressed={texture === spec.texture}
            onClick={() => setTexture(spec.texture)}
          >
            {spec.name}
          </button>
        ))}
      </div>
      <div className="tasteful-phase1-flags">
        {(["subtle", "medium", "bold"] as const).map((value) => (
          <button
            key={value}
            type="button"
            className="tasteful-phase1-flag"
            aria-pressed={intensity === value}
            onClick={() => setIntensity(value)}
          >
            {value}
          </button>
        ))}
        <button
          type="button"
          className="tasteful-phase1-flag"
          aria-pressed={isolated}
          onClick={() => setIsolated((value) => !value)}
        >
          Texture isolation
        </button>
        <button
          type="button"
          className="tasteful-phase1-flag"
          aria-pressed={animated}
          onClick={() => setAnimated((value) => !value)}
        >
          Animate cover
        </button>
      </div>
    </>
  )

  return (
    <>
      <CompareGrid>
        <Panel
          label="Stock"
          hint="flat shadcn card, no material"
          toolbar={
            <div className="tasteful-compare-toolbar-reserve">
              <div aria-hidden="true">{tastefulToolbar}</div>
              <p className="tasteful-texture-stock-note">
                Stock stays flat. Texture controls live on Tasteful.
              </p>
            </div>
          }
        >
          <div className="tasteful-stock-card">
            <p className="text-sm font-medium">Specimen plate</p>
            <p className="mt-1 text-sm opacity-70">
              A plain card. No grain, no hatch, no density.
            </p>
          </div>
        </Panel>
        <Panel
          label="Tasteful"
          hint={
            isolated
              ? "texture on, same box as the quiet card"
              : "Tasteful with texture off"
          }
          toolbar={tastefulToolbar}
        >
          <SurfaceCard
            texture={isolated ? texture : "none"}
            textureIntensity={intensity}
          >
            <p className="text-sm font-medium">Specimen plate</p>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--tasteful-text-muted)" }}
            >
              Tasteful keeps the same card. Texture sits underneath.
            </p>
          </SurfaceCard>
        </Panel>
      </CompareGrid>

      <div className="mt-8">
        <DemoStages
          render={() => (
            <div className="tasteful-texture-gallery">
              {SPECS.map((spec) => (
                <SpecCard
                  key={spec.texture}
                  spec={spec}
                  density={
                    intensity === "bold" ? 0.7 : intensity === "medium" ? 0.5 : 0.3
                  }
                />
              ))}
            </div>
          )}
        />
      </div>

      <section className="mt-10">
        <h2 className="font-heading text-xl tracking-tight">Pairings</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Quiet by default. One loud detail. Grain on a card, debossed grain in
          a well, emboss on PressSpring, brushed metal on the secondary, and
          black-and-acid dither only on the cover.
        </p>
        <DemoStages
          className="mt-4"
          render={() => (
            <div className="grid gap-4">
              <SurfaceCard texture="grain" textureIntensity="subtle">
                <p className="text-sm font-medium">Grain card</p>
                <Well texture="grain" textureIntensity="medium" className="mt-3">
                  <WellRow>Debossed well, same grain</WellRow>
                  <WellRow>Rows stay readable</WellRow>
                </Well>
              </SurfaceCard>
              <Glass texture="grain" textureIntensity="subtle" className="p-4">
                <p className="text-sm font-medium">Grain glass</p>
                <p
                  className="mt-1 text-sm"
                  style={{ color: "var(--tasteful-text-muted)" }}
                >
                  Texture follows the glass corner.
                </p>
              </Glass>
              <SearchCapsule
                texture="scanline"
                textureIntensity="medium"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onClear={() => setQuery("")}
                placeholder="Search"
                shortcut="⌘K"
              />
              <StatWell
                texture="contour"
                textureIntensity="medium"
                stats={[
                  { label: "Plates", value: 10 },
                  { label: "Stops", value: 5 },
                ]}
              />
              <Texture
                texture="hatch"
                textureIntensity="medium"
                className="tasteful-texture-plate"
              >
                <p className="text-sm font-medium">Hatch plate</p>
              </Texture>
              <div className="flex flex-wrap gap-3">
                <PressSpringButton texture="emboss" textureIntensity="medium">
                  Emboss press
                </PressSpringButton>
                <PressSpringButton
                  texture="metal"
                  textureIntensity="medium"
                  className="tasteful-press-secondary"
                >
                  Brushed metal
                </PressSpringButton>
              </div>
              {animated ? (
                <ShaderCover
                  texture="dither"
                  textureIntensity="bold"
                  textureAnimated
                  accent="#c8f542"
                >
                  <div className="tasteful-shader-label">
                    <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
                      Cover 01
                    </p>
                    <p className="mt-1 text-sm font-medium">Acid dither.</p>
                  </div>
                </ShaderCover>
              ) : (
                <ShaderCover
                  texture="dither"
                  textureIntensity="bold"
                  textureAnimated={false}
                  accent="#c8f542"
                >
                  <div className="tasteful-shader-label">
                    <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
                      Cover 01
                    </p>
                    <p className="mt-1 text-sm font-medium">Acid dither.</p>
                  </div>
                </ShaderCover>
              )}
            </div>
          )}
        />
      </section>

      <CompareNote>
        Isolation turns Tasteful texture off without changing Stock. Density
        changes the pattern: hatch tightens, halftone dots grow, dither fills
        more cells. Paper loads only when Animate cover is on.
      </CompareNote>
      <AgentInspector
        craftState={{ texture, intensity, isolated, animated }}
      />
    </>
  )
}

export { TexturesDemo }
