# Hamza Balala — Portfolio

A pixel-art, story-driven portfolio for **Hamza Balala**, Software Engineer.

The site is built as a scrollable side-scrolling journey: city rooftop, workshop,
systems room, proof gallery and portal. On desktop, the story is pinned and the
world moves as you scroll; on mobile and for reduced-motion users, the same
content is presented as a fast, accessible vertical experience.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Motion for scroll-linked animation
- Lenis for smooth scrolling
- Static generation — no backend required

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Content

The portfolio intentionally features **one public project**:

- [`react-compat-check`](https://github.com/HamzaBlala49/react-compat-check) — pre-flight compatibility checks for React upgrades.

The rest of the site focuses on engineering practice: frontend architecture,
React and Next.js performance, design systems, accessibility, monorepos and CI/CD.

## Structure

```text
src/app/                     routes, metadata, sitemap and robots
src/components/story/        pinned desktop journey
src/components/sections/     shared portfolio content
src/components/pixel/        character, particles and terminal UI
src/components/ui/           pixel design-system primitives
src/lib/site.ts              site content and project data
public/pixel/                generated pixel-art scenes, sprites and icons
public/work/                 project screenshots
scripts/generate_art.py      regenerates the pixel art
legacy/                      the previous HTML portfolio, kept for reference
```

Regenerate the art after changing the generator:

```bash
python3 scripts/generate_art.py
```

## Deployment

The app is a static Next.js build and can be deployed on Vercel with the
repository root as the project directory. The previous HTML site is preserved in
`legacy/`; it is not part of the Next.js build.
