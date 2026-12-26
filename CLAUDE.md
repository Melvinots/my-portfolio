# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page personal portfolio: React 18 + Vite 5 + Tailwind CSS 3, plain JavaScript (JSX), no backend.

## Commands

```bash
npm run dev      # dev server, served under /my-portfolio/
npm run build    # production build to dist/
npm run preview  # serve the built dist/
npm run lint     # eslint .
```

There is no test suite. Lint currently fails on existing `react/no-unescaped-entities` errors (raw apostrophes in the JSX text of `About.jsx`, `Contact.jsx` and `Home.jsx`); CI does not run lint.

## Deployment

Pushing to `main` deploys the live site: `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages. `npm run deploy` publishes manually from the local working tree, bypassing CI.

The site is hosted under a subpath (`base: "/my-portfolio/"` in `vite.config.js`), so reference `public/` files from JSX as `` `${import.meta.env.BASE_URL}file` ``, not `/file`.

## Architecture

`App.jsx` renders the navbar and every section in order on one page. Navigation uses hash anchors, not routes (`react-router-dom` is installed but unused): each `href` in `src/constants/navigation.js` must match a `<section id>`.

Content is separated from presentation. Sections in `src/sections/` map over arrays in `src/constants/`, so most content updates only touch the constants:

- `about.js`: `attainments` feeds the timeline in About. It is written oldest first and `.reverse()`d on export, so append new entries at the end. `description` is an optional single sentence, kept short on purpose so the page doesn't repeat the resume; `title` is not displayed. `facts` feeds the snapshot card in **Home**, not About; an entry has either `value` or `links`.
- `projects.js`: array order is display order, and the first project gets the full-width lead card (its screenshot is cropped to 3:2, the others to 16:9). Projects shows the first 3 (`INITIAL_COUNT`) until "View All Projects" is clicked. `featured` only changes the card border; a null `demoUrl` hides the demo link.
- `skills.js`: grouped skill lists.

Some content is still hardcoded in JSX. A job change means updating `attainments`, `facts`, the title and tagline in `Home.jsx`, the meta tags in `index.html`, `public/og-image.png` (link preview), the intro paragraph in `About.jsx`, and `public/MelvinBonde_Resume.pdf`. The contact email appears in both `Home.jsx` and `Contact.jsx`.

Sections, components and images are imported through `index.js` barrels. A new project screenshot goes in `src/assets/images/` and must be imported and exported in its `index.js` before `projects.js` can use it.

## Styling

Styling is inline Tailwind utilities. The brand color is written as the arbitrary value `[#213A57]` throughout; the `--color-primary` variable in `src/index.css` holds the same color but nothing uses it, so changing it has no effect.
