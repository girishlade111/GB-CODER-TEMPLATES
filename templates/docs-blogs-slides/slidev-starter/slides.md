---
theme: default
title: Slidev Presentation Starter
transition: slide-left
mdc: true
fonts:
  provider: none
  sans: system-ui, -apple-system, sans-serif
  mono: ui-monospace, SFMono-Regular, monospace
---

# Slidev Presentation Starter

Presentations built from Markdown, syntax-highlighted code, and Vue 3 components.

Use arrow keys, spacebar, or bottom navigation controls to advance slides.

<!--
Welcome presenter notes: edit slides.md for instant HMR updates.
-->

---
transition: fade-out
---

# Interactive Vue Inside Slides

Drop custom Vue components into `components/` and use them directly inside `slides.md`:

<div class="mt-6">
  <Counter :initial="2" />
</div>

---
transition: slide-up
---

# Code Examples & Progressive Clicks

```ts {all|1-3|5-7|all}
export interface SlideDeckConfig {
  theme: 'default' | 'seriph';
  transition: 'slide-left' | 'fade-out';
}

export function describeDeck(title: string): string {
  return `Presenting: ${title}`;
}
```

<v-click>

- Markdown-first authoring with zero context switching
- Built-in navigation controls, overview grid (`o`), and presenter mode

</v-click>

---
layout: center
class: text-center
---

# End of Deck

Edit `slides.md` to add more slides or speaker notes.
