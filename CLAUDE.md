# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Next.js app that showcases every shadcn/ui component installed in `components/ui/` as a live, browsable gallery (`app/page.tsx`). It is not a component library that gets published/consumed elsewhere — it's the demo surface itself: pick a component, see every variant/size/state rendered, and see the exact code that produced it.

> **Important:** `AGENTS.md` warns this project pins a Next.js version with breaking API/convention changes from what you may have trained on. Before writing Next.js-specific code, check the relevant guide under `node_modules/next/dist/docs/` and heed deprecation notices.

## Commands

```bash
npm run dev         # start dev server (next dev)
npm run build        # production build
npm run start         # run a production build
npm run lint           # eslint
npm run format          # prettier --write on **/*.{ts,tsx}
npm run typecheck        # tsc --noEmit
```

There is no test runner configured in this repo.

To add a new shadcn component:

```bash
npx shadcn@latest add <component>
```

This installs into `components/ui/`.

## Architecture

**Adding a component demo to the gallery is data, not wiring.** Each gallery category lives in `components/gallery/sections/*.tsx` (`inputs.tsx`, `overlays.tsx`, `navigation.tsx`, `feedback.tsx`, `layout.tsx`, `data-display.tsx`, `chat-kit.tsx`) and exports an array of `ComponentDemo` objects (`components/gallery/types.ts`):

```ts
type ComponentDemo = { slug, name, description?, code, render: () => ReactNode }
```

`components/gallery/registry.tsx` imports each section's array and assembles them into `GalleryCategory[]`, which is the single source of truth consumed by `app/page.tsx`. To add a demo: push a `ComponentDemo` into the relevant section array (or create a new section file and register its export in `registry.tsx`). No other wiring — nav, anchors, and layout are all generated from that list.

Rendering pipeline: `app/page.tsx` → `CategorySection` → `ComponentShowcase` (both in `components/gallery/showcase-section.tsx`), which renders `component.render()` next to a `CodeBlock` showing `component.code` side by side. `demo-kit.tsx` provides `DemoRow`/`DemoStack` layout helpers used across section files to arrange variant grids consistently.

`components/ui/` holds the shadcn primitives themselves (generated via the shadcn CLI — treat as vendored, edit with care) as distinguished from `components/gallery/`, which is this repo's own showcase scaffolding.

Design tokens exported from Figma live in `figma/*.tokens.json` (light/dark mode) — cross-reference these against `app/globals.css` / the shadcn `baseColor` config in `components.json` if colors need to change.

## Conventions

- No semicolons, double quotes, `es5` trailing commas, 80-col width (`.prettierrc`). Tailwind classes are auto-sorted via `prettier-plugin-tailwindcss` against `app/globals.css`.
- Import alias `@/*` maps to repo root (`tsconfig.json`); shadcn aliases (`components.json`) mirror this: `@/components`, `@/components/ui`, `@/lib`, `@/hooks`.
