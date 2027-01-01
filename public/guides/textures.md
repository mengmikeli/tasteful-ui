# Textures

Taste, explained: a surface can carry one quiet material. Texture is opt-in. The default stays the current untextured look.

## Why density, not just opacity

A louder hatch is not a more transparent hatch. Density changes the pattern: hatch lines tighten and then cross, halftone dots grow, dither fills more Bayer cells, stipple adds dots, contour and engraving add lines. `textureIntensity` (`subtle` | `medium` | `bold`) snaps to that ramp. `textureDensity` accepts 0–1 and snaps to 10 / 30 / 50 / 70 / 90.

## When to use which

- **grain.** Cards and quiet shells. Why: film grain makes a flat plate feel handled, without drawing a picture.
- **dither.** One cover, black and acid. Why: ordered dither is the loud detail; it does not belong on every card.
- **halftone.** A printed plate. Why: one dot grid reads as ink, not as decoration.
- **metal.** Secondary buttons. Why: brushed metal marks a secondary action without inventing a new shape.
- **emboss.** PressSpring and wells. Why: a raised button and a recessed well feel physical. Pair wells with grain.
- **scanline.** Narrow strips. Why: static lines add a technical read; they never flicker.
- **hatch.** Disabled or loading strips. Why: workshop hatching says “not the main task.”
- **stipple.** Soft plates. Why: irregular dots stay quieter than a hard grid.
- **contour.** Wells and data plates. Why: one family of curves maps a surface without boxing it in.
- **engrave.** Labels and wells. Why: swelling parallel lines feel official and stay still.

Skipped on purpose: pixel blocks, chalk dust, watercolor, mosaic, knit, ASCII, wireframe, cel-shading, paper-cut, low poly. They fight 32px capsules, text contrast, or the quiet shell.

## API

```tsx
<SurfaceCard texture="grain" textureIntensity="subtle" />
<Well texture="grain" />
<PressSpringButton texture="emboss" />
<Texture texture="hatch" textureDensity={0.7} />
```

`textureAnimated` is only for ShaderCover. Paper stays out of the bundle until that flag is on.

Texture sits under content. Contrast stays AA. Forced colors and more-contrast remove the overlay. Reduced motion keeps animated covers still.
