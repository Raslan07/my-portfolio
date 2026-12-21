<div align="center">
  <img src="public/favicon.svg" alt="Mostafa Raslan monogram" width="48" height="48" />
  <h1>Mostafa Raslan — Portfolio</h1>
  <p>
    Personal portfolio for <strong>Mostafa Raslan</strong>, AI &amp; Software Engineer.<br />
    Built with React 19, TypeScript, Vite, Tailwind CSS v4, and Lenis.
  </p>
</div>

---

## Overview

An editorial, single-page developer portfolio designed around high-contrast monochrome typography, live GitHub activity tracking, and accessible, hardware-accelerated motion.

### Key Features

- **Editorial Typography & Layout**: Full-viewport hero pairing `Newsreader` display headings, `Inter` body copy, and `JetBrains Mono` tabular metadata (`src/index.css`).
- **Interactive Theme System**: Smooth `380ms` dark/light mode transitions backed by CSS custom properties (`src/tokens.css`), persisted in `localStorage` with a synchronous no-flash initializer in `index.html`, and toggled from both the header and the pixel-art glyphs in the hero.
- **Smooth Scrolling & Section Reveals**: `Lenis` momentum scrolling and anchor navigation paired with blur-to-focus scroll reveals (`IntersectionObserver`) and full `@media (prefers-reduced-motion: reduce)` support.
- **Expandable Project Index**: Keyboard-accessible 4-column project table (`PROJECT | CATEGORY | STACK | YEAR`) with smooth accordion details and repository links (`src/components/ProjectsGrid.tsx`).
- **Live GitHub Activity**: Automated daily snapshot (`scripts/fetch-github.ts` & `.github/workflows/sync-github.yml`) powering an interactive `52 × 7` contribution heatmap (arrow-key navigable with screen-reader table fallback) and a recent commits stream with one-click SHA copy.
- **Live Cairo Clock & CV Preview**: Real-time Egypt local clock (`src/utils/cairoClock.ts`) and direct access to `public/CV_Mostafa_Raslan.pdf`.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | React 19 + TypeScript 5.8 | Component architecture and strict type safety |
| **Build Tool** | Vite 7 | Fast HMR dev server and production bundling |
| **Styling** | Tailwind CSS v4 + CSS Tokens | Utility styling mapped to semantic light/dark variables |
| **Motion** | Lenis + CSS Transitions | Smooth momentum scrolling and blur-to-focus reveals |
| **Fonts** | `@fontsource/newsreader`, `inter`, `jetbrains-mono` | Self-hosted typography with `font-display: swap` |
| **Icons** | `lucide-react` + inline pixel SVGs | UI iconography and crisp theme toggle glyphs |
| **Automation** | GitHub Actions + Node (`fetch-github.ts`) | Scheduled daily GitHub contributions and commits sync |
| **Hosting** | Vercel (`vercel.json`) | Zero-config Vite production deployment |

---

## Project Structure

```text
my-portfolio/
├── .github/workflows/
│   └── sync-github.yml           # Daily cron + push workflow to refresh GitHub data
├── public/
│   ├── CV_Mostafa_Raslan.pdf     # Resume PDF served at /CV_Mostafa_Raslan.pdf
│   ├── favicon.svg               # App icon
│   ├── robots.txt
│   └── signature.png             # Personal signature asset
├── scripts/
│   └── fetch-github.ts           # Fetches GitHub contributions & commits into src/data/github.json
├── src/
│   ├── components/
│   │   ├── CommitStreamPanel.tsx # Recent commits list with clipboard SHA copy
│   │   ├── CvCard.tsx            # Resume preview card
│   │   ├── Dock.tsx              # Fixed bottom quick-action bar
│   │   ├── Footer.tsx            # Social links and back-to-top anchor
│   │   ├── GitHubIcon.tsx        # Inline GitHub SVG icon
│   │   ├── HeatmapPanel.tsx      # Keyboard-navigable 52x7 contribution calendar
│   │   ├── HeroSection.tsx       # Full-viewport hero with pixel-art theme toggles
│   │   ├── Navbar.tsx            # Fixed top navigation with scroll-spy & Cairo clock
│   │   ├── ProjectsGrid.tsx      # Expandable 4-column selected projects index
│   │   └── ShowcaseBand.tsx      # Projects & Engineering Activity sections
│   ├── data/
│   │   └── github.json           # Generated GitHub activity snapshot
│   ├── types/
│   │   └── github.ts             # TypeScript definitions for GitHub data
│   ├── utils/
│   │   └── cairoClock.ts         # Egypt/Cairo live time & relative time helpers
│   ├── App.tsx                   # Root layout, Lenis lifecycle, scroll-spy, theme state
│   ├── index.css                 # Font imports, Lenis CSS, base layer, skip link
│   ├── main.tsx                  # React entry point
│   └── tokens.css                # Semantic color, typography, radius, and motion tokens
├── index.html                    # HTML shell with synchronous no-flash theme script
├── package.json
├── tsconfig.json
└── vercel.json                   # Vercel Vite build configuration
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (Node 22 is used in CI)
- npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Raslan07/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Run `prebuild` (`fetch-github.ts`), TypeScript check (`tsc -b`), and Vite production build |
| `npm run preview` | Preview the production `dist/` bundle locally |
| `npm run lint` | Run ESLint across `src/` |
| `npm run typecheck` | Run `tsc --noEmit` without emitting files |
| `npm run sync:github` | Manually refresh `src/data/github.json` via `scripts/fetch-github.ts` |

> [!NOTE]
> `npm run build` automatically executes `prebuild` (`node scripts/fetch-github.ts`). Set `GITHUB_TOKEN` in your environment if you hit unauthenticated GitHub API rate limits during local or CI builds.

---

## Customization

- **Theme & Motion Tokens**: Edit `[data-theme="dark"]`, `[data-theme="light"]`, and animation keyframes in `src/tokens.css`.
- **Projects**: Add or update entries in the `PROJECTS` array inside `src/components/ProjectsGrid.tsx`.
- **Resume**: Replace `public/CV_Mostafa_Raslan.pdf` to update the downloadable CV across the navbar, showcase card, and bottom dock.

---

## Deployment

The project is configured for **Vercel** via `vercel.json`:

- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

Pushing to `main` automatically triggers a production deployment on Vercel.
