# Adding & Publishing Templates

This repository houses external starter payloads consumed lazily by GB Coder. Source code never ships inside GB Coder's JavaScript bundle.

## 1. Template Directory Requirements

Place each template under `templates/<domain>/<template-id>/`:

```text
templates/frontend/my-framework-ts/
├── template.json       # Required metadata manifest
├── package.json        # Required for JS/TS toolchains (omit for static-only templates)
├── package-lock.json   # Optional compatible npm lockfile (v3)
├── LICENSE             # Required attribution & license
├── README.md           # Required usage & startup instructions
└── src/...             # Source files and assets
```

Strict exclusions enforced by CI (`npm run validate`):
- No `node_modules/`, `.git/`, `dist/`, `build/`, `.next/`, `.svelte-kit/`, `.cache/`, or `*.log`
- No `.env` or secret files
- No symlinks or `..` path traversal

## 2. Manifest (`template.json`) Fields

Required fields:
- `id`: unique slug (`[a-z0-9][a-z0-9._-]*`)
- `version`: semver (`1.0.0`)
- `name`, `title`, `description`
- `kind`: `"starter"` or `"website"`
- `framework`, `language`, `languageVariant`, `variants`
- `categories`: array of valid GB Coder categories (`Popular`, `Frontend`, `Backend`, `Fullstack`, `Docs/Blogs/Slides`, `Creative`, `Mobile/VR`, `Vanilla`, `Native Languages`, `Ready-Made Websites`)
- `verificationStatus`: `"verified"` | `"experimental"` | `"cli-only"` | `"unsupported"` | `"planned"`
- `runtimeType`: `"webcontainer"` | `"client-simulated"` | `"planned"`
- `projectType`: `"plain"` | `"react"` | `"vue"`
- `recommendedEditor`: `"vscode"` | `"plain"`
- `packageManager`: `"npm"` | `"pnpm"` | `"yarn"`
- `entry`: entry file path inside the workspace
- `startupConfig`: `{ requiresInstall, requiresBuildStep, devCommand, buildCommand, testCommand, defaultPort, executionKind, autoInstall, autoStart }`

Honest runtime classification rules:
- Use `"verified"` only when actually tested inside WebContainer.
- Use `"cli-only"` for CLI tools and unit test runners (`executionKind: "cli-only"` or `"test-runner"`).
- Use `"experimental"` when a framework compiles or relies on complex CLI toolchains that may have browser limits (for example Ember or SSR edge plugins).

## 3. Build & Verify Locally

```bash
npm run check
```

`scripts/build-catalog.mjs` packages every template into a deterministic ZIP at `dist/templates/<id>/<version>/<id>.zip`, computes its SHA-256 hash and uncompressed/compressed byte sizes, and emits:
- `dist/catalog.json`
- `dist/templates/<id>/<version>/manifest.json`
- `dist/pinned-manifest.json` (used in `gb-coder` to authenticate official auto-run artifacts)

## 4. Trust & Pinned Manifest Sync

GB Coder never blindly trusts remote `catalog.json` claims for automatic script execution. Only artifacts whose `(id, version, sha256, archiveSize)` match the pinned manifest in `GB-CODER-PUBLIC-ALPHA/src/services/templates/pinnedRemoteManifest.ts` auto-run without an extra trust prompt. Unpinned or third-party catalog entries still load cleanly into the editor, subject to Phase 09-11 execution consent.

## 5. GitHub Actions CI

`.github/workflows/publish-templates.yml` runs on pushes/PRs to `main` and manual releases:
1. Executes `npm run validate` and `npm run build`.
2. Checks `dist/` integrity and verifies zero duplicate IDs/aliases.
3. Publishes `dist/` to GitHub Pages (optional release tag attachment when tagged `v*`).
