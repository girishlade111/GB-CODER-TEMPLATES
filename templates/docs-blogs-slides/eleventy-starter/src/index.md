---
layout: base.njk
title: Eleventy 3 Publishing Starter
---

# Eleventy 3 Static Publishing

Eleventy compiles Markdown, Nunjucks templates, and file collections into fast HTML without shipping unnecessary client JavaScript.

## Recent Posts

<ul>
{% for post in collections.posts %}
  <li>
    <a href="{{ post.url }}">{{ post.data.title }}</a>
    <span>({{ post.data.published or "2026-12" }})</span>
  </li>
{% endfor %}
</ul>
