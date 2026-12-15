# TresJS (Vue 3 + Three.js)

Interactive 3D creative starter powered by `@tresjs/core`, `@tresjs/cientos`, `three`, and Vue 3.

## Startup Commands

```bash
npm install
npm run dev
npm run build
```

## Features

- `<TresCanvas>` 3D scene with ambient, directional, and dynamic point lighting
- Camera orbit controls via `@tresjs/cientos` `OrbitControls`
- Delta-time animation loop (`useLoop`) with clean unmount and Vite HMR disposal
- WebGL capability check and `webglcontextlost` fallback UI
- Automatic `prefers-reduced-motion` detection
