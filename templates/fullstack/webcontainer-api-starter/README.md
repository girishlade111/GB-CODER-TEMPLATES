# WebContainer API Developer Starter

Starter workspace demonstrating `@webcontainer/api` (`WebContainer.boot()`, `mount()`, and `spawn()`).

## Nested Runtime Limitation inside GB Coder
When opened inside GB Coder's WebContainer preview iframe, `WebContainer.boot()` cannot launch a second nested WebContainer inside an active WebContainer sandbox. The app honestly detects this environment and disables nested boot instead of faking execution.

To run `WebContainer.boot()` live:
1. Export or clone this project locally.
2. Run `npm install && npm run dev` (Vite serves the required `COOP: same-origin` and `COEP: require-corp` headers).
3. Open `http://localhost:5173` in a top-level browser tab.

## Licensing Note
- `@webcontainer/api` npm SDK package is MIT-licensed.
- StackBlitz WebContainer runtime execution in external commercial/production applications is subject to StackBlitz WebContainer licensing terms.
