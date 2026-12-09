---
title: Building this site, from mockup to GitHub Pages
description: "[Two-line hook: what this is about and why someone should keep reading.]"
date: 2026-11-20
tag: case study
stack: Astro, GitHub Actions
source: https://github.com/benjarojas/benjarojas.github.io
# cover: /writing/building-this-site.jpg
# coverAlt: The three mockup directions side by side
draft: false
---

I wanted a personal site that didn't look like every template on the internet. This is how it went from five screenshots I liked to a page that deploys itself.

[Opening context: why now, what you had before, and what "done" meant for you. Keep it to two short paragraphs — get the reader into the story fast.]

## Starting from references

Before opening an editor I collected the sites I kept coming back to. Looking at them side by side, the pattern was obvious: big lowercase type, muted grounds, one loud accent, and small editorial labels doing the organising.

[What you noticed, what you deliberately left out, and why.]

> The fastest way to avoid a generic site is to decide what you won't do.

## Three mockups, one winner

[Describe the three directions and the moment you picked one. Readers love the rejected options — show them.]

## Astro, and one content file

The site is built with Astro, which outputs plain static HTML. Every piece of text lives in one data file, so updating the site never means touching layout code:

```ts
// src/data/site.ts
export const site = {
  name: '[your name]',
  intro: 'Designer and developer…',
};
```

<aside class="note">

[Callouts are for side-tips that would break the flow — a gotcha, a link, a version caveat.]

</aside>

## Shipping it

A GitHub Actions workflow builds the site on every push to `main` and publishes it to GitHub Pages. No server, no bill.

[What you'd do next, what you're still unsure about, and an invitation to reach out.]
