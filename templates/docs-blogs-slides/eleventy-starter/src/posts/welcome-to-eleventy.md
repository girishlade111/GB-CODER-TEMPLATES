---
title: Welcome to Eleventy 3
published: 2026-12-01
summary: Writing Markdown articles with shared Nunjucks layouts and zero client runtime.
---

# Welcome to Eleventy 3

This post lives at `src/posts/welcome-to-eleventy.md` and inherits `layout: base.njk` from directory data in `src/posts/posts.json`.

```js
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/styles');
}
```

[Back home](/)
