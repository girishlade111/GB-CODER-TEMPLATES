# Remotion (React + TypeScript)

Programmatic video composition starter powered by `remotion` and `@remotion/player` on Vite + React + TypeScript.

## Startup Commands

```bash
npm install
npm run dev
npm run build
```

## Runtime Scope

- **Browser Preview**: Runs `@remotion/player` inside Vite with live HMR, frame scrubbing, scene jumps, spring animations, and local SVG assets (`public/brand-badge.svg`, `public/studio-grid.svg`).
- **Native Studio & Export**: `remotion studio` (`@remotion/cli` / `@remotion/bundler`) and headless Chromium + FFmpeg MP4 video export require a native Node.js environment outside browser WebContainers.
