---
title: Configuration Reference
description: Key Starlight options for GB Coder WebContainer execution.
---

## Image Service

Inside browser WebContainers without native `sharp` binaries, `astro.config.mjs` uses `astro/assets/services/noop`.

## Search Behavior

Pagefind generates its client-side search index when running `npm run build`; in `astro dev`, search displays Starlight's standard development build notice.
