import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"

import {
  AsymmetricDialog,
  Badge,
  Chip,
  Glass,
  GlassLensFilter,
  GlassSurface,
  HeartToggle,
  HoldActionButton,
  HoldToDeleteButton,
  HoverCard,
  LiquidFilter,
  LiquidFilterGroup,
  LiquidFilters,
  LiquidTab,
  LiquidTabs,
  NearestCommand,
  OriginAwareMenu,
  PressSpringButton,
  PressSpringLink,
  SearchCapsule,
  StableLabel,
  StableLabelButton,
  StatWell,
  SurfaceCard,
  Texture,
  Toaster,
  Tooltip,
  TooltipProvider,
  Well,
  WellRow,
} from "../src/index"
import { ReorderList } from "../src/motion"
import { ShaderCover } from "../src/shaders"

describe("SSR smoke", () => {
  it("renders every exported component without touching window", () => {
    const html = renderToStaticMarkup(
      <div>
        <OriginAwareMenu>
          <OriginAwareMenu.Trigger>Open</OriginAwareMenu.Trigger>
        </OriginAwareMenu>
        <StableLabel labels={["Copy", "Copied"]} index={0} />
        <StableLabelButton labels={["Copy", "Copied"]} />
        <HoldActionButton />
        <HoldToDeleteButton />
        <AsymmetricDialog>
          <AsymmetricDialog.Trigger>Open</AsymmetricDialog.Trigger>
        </AsymmetricDialog>
        <NearestCommand>
          <NearestCommand.Input />
          <NearestCommand.List>
            <NearestCommand.Item>New issue</NearestCommand.Item>
            <NearestCommand.Empty />
          </NearestCommand.List>
        </NearestCommand>
        <Toaster />
        <HoverCard>
          <HoverCard.Trigger href="#preview">Preview</HoverCard.Trigger>
        </HoverCard>
        <TooltipProvider>
          <Tooltip>
            <Tooltip.Trigger>Hint</Tooltip.Trigger>
          </Tooltip>
        </TooltipProvider>
        <LiquidTabs defaultValue="reports" refraction>
          <LiquidTab value="reports">Reports</LiquidTab>
          <LiquidTab value="library">Library</LiquidTab>
        </LiquidTabs>
        <LiquidFilterGroup defaultValue="all">
          <LiquidFilter value="all">All</LiquidFilter>
        </LiquidFilterGroup>
        <LiquidFilters defaultValue="all">
          <LiquidFilter value="all">All</LiquidFilter>
        </LiquidFilters>
        <PressSpringButton>Press</PressSpringButton>
        <PressSpringLink href="#go">Go</PressSpringLink>
        <HeartToggle />
        <Glass tier={2} refraction>
          Glass
        </Glass>
        <GlassSurface tier={1}>Surface</GlassSurface>
        <GlassLensFilter id="ssr-lens" />
        <SurfaceCard texture="grain">Card</SurfaceCard>
        <Texture texture="hatch" textureDensity={0.5}>
          Plate
        </Texture>
        <Well>
          <WellRow>Row</WellRow>
        </Well>
        <SearchCapsule />
        <StatWell stats={[{ label: "Pieces", value: 12 }]} />
        <Chip>Chip</Chip>
        <Badge tone="new" />
        <ShaderCover>Cover</ShaderCover>
        <ReorderList
          items={[{ id: "a", label: "Alpha" }]}
          onReorder={() => {}}
        />
      </div>
    )

    expect(html).toContain("Reports")
    expect(html).toContain("tasteful-glass")
    expect(html).toContain("ssr-lens")
    expect(html).toContain("tasteful-well")
    expect(html).toContain("Hold to delete")
    expect(html).toContain("tasteful-shader-cover")
    expect(html).toContain("tasteful-reorder")
  })
})
