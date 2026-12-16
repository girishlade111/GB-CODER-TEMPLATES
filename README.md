# GB Coder Templates

Official external template repository for [GB Coder](https://github.com/girishlade111/GB-CODER-PUBLIC-ALPHA).

## Monorepo Layout

- `templates/frontend/` - Frontend framework starters (React TS, Vue TS, Preact, Lit, Svelte, Qwik, SolidJS, Ember, Effector, Bootstrap 5)
- `templates/vanilla/` - Vanilla JavaScript, TypeScript, Node.js, Nodemon, Vitest, Webpack, and RxJS starters
- `templates/backend/` - Backend runtimes (Express.js JS/TS, NestJS TS, Koa.js JS, Egg.js JS, FeathersJS TS, GraphQL Yoga TS, JSON Server, JSON GraphQL Server, H3 TS, Nitro TS)
- `templates/fullstack/` - Reserved for Fullstack runtimes (Phase 15+)
- `templates/docs-blogs-slides/` - Reserved for Docs, Blogs & Slides generators (Phase 16+)
- `templates/creative/` - Creative, 3D, video, and motion starters (TresJS Vue, Remotion React TS, GSAP React/Vue/Svelte/Next.js/Nuxt 3/SvelteKit)
- `templates/mobile-vr/` - NativeScript Mobile (JS, TS, Angular, Vue, Svelte, React) & visionOS (TS, Angular, React, SolidJS, Svelte, Vue) starters
- `templates/native/` - Native & WebAssembly language starters (Python Pyodide basic & multi-file + NumPy, PHP 8.3 basic & SQLite forms, WordPress 6.7 Playground, and jq 1.8.2 WASM)
- `templates/websites/` - Reserved for migrated Ready-Made Website ZIP archives (Phase 14+)
- `dist/` - Versioned static ZIP artifacts (`templates/<id>/<version>/<id>.zip`) and `catalog.json` with SHA-256 digests and archive byte sizes

## Delivery Architecture

Templates are served as static immutable artifacts over HTTPS with CORS/CORP headers (`raw.githubusercontent.com/<owner>/GB-CODER-TEMPLATES/<sha>/dist/...`, jsDelivr CDN, GitHub Pages, or a configured Cloudflare R2 bucket). Each template archive is downloaded individually on selection and verified against its SHA-256 digest before extraction.

## Scripts

```bash
npm run validate   # Validate template manifests, IDs, aliases, path safety, and excluded artifacts
npm run build      # Build deterministic ZIP archives, per-template manifests, checksums, and dist/catalog.json
npm run check      # Run both validate and build
```

## License

MIT unless explicitly noted in an individual template's `LICENSE` file.
