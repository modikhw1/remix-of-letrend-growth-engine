# Project rules

- The start page (`src/pages/site/Home.tsx`) has its own paste-up look: styles live in `src/styles/pasteup.css` scoped under `.pg` with `pu-` class names, building blocks in `src/components/pasteup/`, copy in `src/content/homePasteup.ts`. Why: the collage palette and fonts must not leak into the other pages, which keep the shared site layout and tokens.
- Cut-letter styling must be deterministic (seeded by index, no `Math.random`). Why: pages are prerendered and must hydrate to the same markup.
