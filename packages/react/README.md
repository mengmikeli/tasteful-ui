# @tasteful-ui/react

Composable interaction-craft React components. Import the precompiled CSS — no Tailwind scanner required.

```bash
npm install @tasteful-ui/react @ui-sdk/core @ui-sdk/react
```

```tsx
import "@tasteful-ui/react/tokens.css"
import "@tasteful-ui/react/styles.css"
import { LiquidTabs, HeartToggle, Toaster } from "@tasteful-ui/react"
import { GlassLensFilter } from "@tasteful-ui/react/glass-lens"
import { generateAccentTheme } from "@tasteful-ui/react/theme"
```

Optional peers:

```bash
npm install motion@15.0.4
npm install @paper-design/shaders-react@0.0.84
```

```tsx
import { ReorderList } from "@tasteful-ui/react/motion"
import { ShaderCover } from "@tasteful-ui/react/shaders"
```

Textures are opt-in on surfaces: `texture="grain"` with `textureIntensity` or `textureDensity`. Default is none.


Dark-first ink preset:

```html
<html data-tasteful-theme="ink">
```

Glass rim and liquid tab-pill motion follow Liquid Glass UI by Bilal Abdullah Gürşen (https://github.com/bilalgursen/liquid-glass, MIT). This package is an independent reimplementation; no code was copied.

Motion (MIT), chroma-js (BSD-3-Clause AND Apache-2.0), Paper Shaders (Apache-2.0, pin 0.0.84). See NOTICE.
