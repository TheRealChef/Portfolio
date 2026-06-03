# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server (Vite, localhost:5173)
npm run build      # tsc type-check + Vite production build → dist/
npm run preview    # serve the dist/ build locally
```

There are no tests or linters configured.

## Architecture

Single-page portfolio built with React 18, TypeScript, and Vite. Deployed as a static site (GitLab Pages, `base: '/'`). All styling is done via CSS custom properties — Tailwind is installed but **not used**; do not add Tailwind classes to components.

### Design system

The design system lives entirely in `src/index.css` and is driven by two HTML attributes on `<html>`:

- `data-dir="mono"` | `"quiet"` — selects the design direction (bold/editorial vs. refined/minimal), each with its own fonts and geometry
- `data-theme="dark"` | `"light"` — selects the colour palette

Every colour, font, border-radius, and spacing token is a CSS custom property (`--bg`, `--fg`, `--accent`, `--font-display`, `--radius`, `--section-pad`, etc.). Components use these tokens via inline styles — never hardcode colour values.

Global utility classes from index.css: `.wrap`, `.display`, `.mono`, `.eyebrow`, `.section`, `.grid-bg`, `.btn`, `.btn-accent`, `.btn-sm`, `.card`, `.chip`, `.reveal`, `.live-dot`, `.marquee-track`, `.ulink`.

### State management

All user-controllable state (design direction, theme, language, accent colour, motion, text scale) lives in a single `useTweaks` hook (`src/hooks/useTweaks.ts`) persisted to `localStorage`. There are **no React context providers** — state is prop-drilled from `App.tsx` down to components.

```ts
const [tw, setTweak] = useTweaks()  // tw: TweakState
setTweak('theme', 'light')
```

### Routing

Client-side routing is hash-based, handled in `App.tsx`. Two routes:
- `#/` (home) — renders all sections sequentially
- `#/case/<id>` — renders `CaseStudy` for a given GitLab project ID

### Internationalisation

All copy lives in `src/i18n/translations.ts` as a typed `translations.en | translations.hr` object. The active language is in `tw.lang`. Components receive `t: typeof translations.en` as a prop — never import translations directly inside components.

### Projects / data

- `src/data/index.ts` — `SKILL_GROUPS`, `TECH_TAGS`, `INTEREST_ICONS`, `MOCK_PROJECTS`, `PROJECT_CONTENT` (curated case study copy keyed by lowercased project name)
- `src/hooks/useGitLabProjects.ts` — fetches from the GitLab API with 10-min localStorage cache; falls back to `MOCK_PROJECTS` if the API is unreachable; returns `{ projects, loading, live }`
- `src/config.ts` — `SITE` object (name, email, urls, handles)

### Shared UI primitives (`src/components/ui/`)

| File | What it does |
|---|---|
| `Reveal.tsx` | IntersectionObserver scroll-reveal (replaces Framer Motion) |
| `Magnetic.tsx` | Subtle pointer-follow effect on CTAs |
| `Icons.tsx` | All SVG icons as an `Icon.*` object of render functions |
| `SectionHead.tsx` | Eyebrow + h2 + description section header |

### Adding a case study

Add an entry to `PROJECT_CONTENT` in `src/data/index.ts` keyed by the lowercased GitLab project name. The `CaseStudy` component picks it up automatically.

### Fonts

Six Google Font families are loaded in `index.html`. The active set depends on `data-dir`:
- **mono**: Bricolage Grotesque (display), Space Grotesk (body), JetBrains Mono (mono)
- **quiet**: Spectral (display), Hanken Grotesk (body), Spline Sans Mono (mono)
