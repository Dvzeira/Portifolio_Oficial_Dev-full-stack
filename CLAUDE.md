# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow

After every change to the codebase, create a git commit with a concise message describing what was changed.

## Commands

```bash
npm run dev      # Start Vite dev server (hot-reload)
npm run build    # Type-check (tsc) then bundle for production
npm run preview  # Preview the production build locally
```

There are no tests in this project.

## Architecture

Single-page portfolio app built with React 18 + TypeScript + Vite. No routing library — the page is a single scroll with anchor sections (`#home`, `#projects`, `#about`, `#skills`, `#contact`).

**Theme system** — `App.tsx` holds the only piece of global state: `theme: 'dark' | 'light'`. It persists to `localStorage`, syncs with `prefers-color-scheme` on first visit, and applies the `dark` class to `<html>`. All theming is done via CSS custom properties in `src/index.css` under `:root` (light) and `html.dark` (dark). No CSS-in-JS, no Tailwind.

**Scroll animations** — `App.tsx` sets up a single `IntersectionObserver` that adds the `visible` class to every `.fade-in` element when it enters the viewport. Components mark animatable elements with `className="fade-in"`.

**Component structure** — each section is a self-contained component in `src/components/`. Sections own their own data (e.g., the `projects` array in `Projects.tsx`, the `skills` array in `Skills.tsx`). The only prop drilling is `theme`/`toggleTheme` passed from `App` down to `Navbar`.

**Navbar** — tracks the active section via a scroll listener that compares `window.scrollY` against each `<section>`'s `offsetTop`. Smooth-scrolls to sections via `scrollIntoView`. Mobile menu is toggled by local `isMenuOpen` state.

**Icons** — Font Awesome (via CDN in `index.html`) for UI icons, Devicon (via CDN) for skill/tech icons. The Claude skill has a custom inline SVG (`ClaudeIcon` component in `Skills.tsx`) since Devicon doesn't have one.

**Static assets** — the PDF résumé (`Currículo Davi Andrade da Silva.pdf`) lives at the project root and is referenced directly from `Hero.tsx` as a relative path (served by Vite as a static asset).
