<p align="center">
  <img src="public/logo.svg" alt="Kobol" width="96" height="96">
</p>

<h1 align="center">kobol-site</h1>

<p align="center">
  The marketing/landing site for <a href="https://github.com/kobol-lang/kobol"><b>Kobol</b></a> —
  a modern, COBOL-inspired language for the JVM.<br>
  Live at <a href="https://kobol-lang.org/">kobol-lang.org</a>.
</p>

---

## Tech stack

| | |
|---|---|
| UI | React 19 |
| Routing | React Router 6 route records |
| Rendering | Vite React SSG static generation |
| Build | Vite 8 + TypeScript 6 |
| Styling | Tailwind CSS v4 (`@theme` tokens — the clay/warm palette) |
| Lint | ESLint 10 + typescript-eslint |
| Hosting | GitHub Pages (custom domain) |

## Develop

```bash
npm install
npm run dev        # local dev server with HMR
npm run lint       # eslint
```

## Build

```bash
npm run build      # type-checks (tsc -b), then emits minified output to docs/
npm run preview    # preview the production build locally
```

The build is written to **`docs/`** (set in [vite.config.ts](vite.config.ts)) so GitHub Pages can
serve it. Vite uses `base: '/'`, and `vite-react-ssg` emits nested static pages. Commit `docs/`
after each rebuild.

## Routes

Routes are declared in `src/routes.tsx`:

| Route | Page |
|---|---|
| `/` | Main product and installation page |
| `/blog` | Blog index |
| `/blog/:slug` | Static blog-post pages |
| `/capabilities` | Enterprise capabilities page |

## Structure

- `src/main.tsx` — Vite React SSG entry point.
- `src/routes.tsx` — route records and blog static-path generation.
- `src/App.tsx` — home page.
- `src/pages/` — blog index, blog posts, and capabilities pages.
- `src/components/` — shared shell, header, footer, SEO, and JSON-LD.
- `src/data/blogPosts.ts` — blog content and metadata.
- `src/index.css` — Tailwind import and clay/warm theme tokens (`@theme`).
- `public/` — static and discoverability files copied into `docs/`.
- `docs/` — generated GitHub Pages output.

Code samples follow the
[language specification](https://github.com/kobol-lang/kobol/blob/main/docs/LANGUAGE_SPEC.md).
Runnable examples live in the
[Kobol tutorial](https://github.com/kobol-lang/kobol-tutorial) and
[capability examples](https://github.com/kobol-lang/kobol-capability-examples).
