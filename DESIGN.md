# DESIGN.md — Lavender & Obsidian

Portfolio specification for **Mostafa Raslan** (AI Engineer & Software Engineer).

---

## 1. Design Principles

| # | Principle | Rule |
|---|---|---|
| 1 | Dark-first, relaxed contrast | Never use pure `#000000` or `#FFFFFF` for dark-mode surfaces or body ink. |
| 2 | Step elevation + inner highlight | Depth uses surface lightness steps + `1px` top inner highlight (`highlight`). Zero drop shadows. |
| 3 | Single radius ladder | Use only `24px`, `16px`, `12px`, `9999px`, `3px`. Pills (`9999px`) only for nav, buttons, tags, dock. |
| 4 | Rationed color | Periwinkle (`accent-*`) = interaction/focus; emerald (`emerald*`) = availability/contributions; all else neutral. |
| 5 | Ambient decoration | Orbs and band glows are `pointer-events: none`, `z-index: 0`, slow/static, never competing with text. |

---

## 2. Color Tokens

### 2.1 Semantic Surface, Ink & Border Tokens

| Token | Dark (Default) | Light (Secondary) | Usage |
|---|---|---|---|
| `--canvas` | `#0B0C10` | `#F3F4FA` | Page background, dock CTA ink |
| `--surface-1` | `#111318` | `#FFFFFF` | Nav pill fallback, showcase band, dock base |
| `--surface-2` | `#171A21` | `#FFFFFF` | Cards, heatmap panel, commit stream panel |
| `--surface-3` | `#1E222B` | `#ECEEF5` | Hover rows/cards, hero icon squircles |
| `--ink` | `#E6E8EE` | `#111216` | Body copy, section headings, dock CTA fill |
| `--ink-strong` | `#F8FAFC` | `#0B0C10` | Hero `<h1>` headline only |
| `--ink-muted` | `#9AA3B2` | `#4B5563` | Secondary text, descriptions (`>=4.5:1` on `surface-1/2`) |
| `--ink-subtle` | `#6B7385` | `#6B7280` | Decorative metadata only; never essential text |
| `--hairline` | `rgba(255,255,255,0.08)` | `rgba(17,18,22,0.08)` | Dividers, footer top border, metadata bar separators |
| `--rim` | `rgba(255,255,255,0.10)` | `rgba(17,18,22,0.10)` | Card, nav, band, squircle, dock borders (`1px solid`) |
| `--rim-strong` | `rgba(255,255,255,0.16)` | `rgba(17,18,22,0.18)` | Hover and focus-visible border state |
| `--highlight` | `inset 0 1px 0 rgba(255,255,255,0.04)` | `inset 0 1px 0 rgba(255,255,255,0.80)` | Top inner edge elevation on surfaces |
| `--accent-text` | `#8FA6FF` | `#2563EB` | Links, active nav label/dot, focus ring |
| `--accent-serif` | `#B8C0FF` | `#2563EB` | Single italic serif word (`Engineer.`) |
| `--accent-fill` | `#2F5FE3` | `#2563EB` | Solid accent fills with `#FFFFFF` text (`>=5:1`) |
| `--emerald` | `#34D399` | `#10B981` | Status dot fill |
| `--emerald-glow` | `0 0 8px rgba(52,211,153,0.35)` | `0 0 6px rgba(16,185,129,0.28)` | Subtle dot halo only (no saturated neon) |
| `--emerald-text` | `#6EE7B7` | `#047857` | Availability & contribution text (`>=4.5:1`) |

### 2.2 Frosted Glass, Ambient Orbs, Band Glows & Heatmap

| Token | Dark (Default) | Light (Secondary) | Notes |
|---|---|---|---|
| `--glass-nav` | `rgba(17,19,24,0.72)` | `rgba(255,255,255,0.78)` | Paired with `backdrop-filter: blur(24px)` (`backdrop-blur-xl`) |
| `--glass-cv` | `rgba(23,26,33,0.60)` | `rgba(255,255,255,0.72)` | Paired with `backdrop-filter: blur(16px)` (`backdrop-blur-md`) |
| `--glass-dock` | `rgba(11,12,16,0.70)` | `rgba(243,244,250,0.78)` | Paired with `backdrop-filter: blur(24px)` (`backdrop-blur-xl`) |
| `--orb-periwinkle` | `rgba(129,140,248,0.14)` | `rgba(99,102,241,0.08)` | `640px` circle, `filter: blur(140px)`, fixed top-left, `pointer-events: none` |
| `--orb-sky` | `rgba(56,189,248,0.08)` | `rgba(56,189,248,0.06)` | `520px` circle, `filter: blur(140px)`, fixed bottom-right, `pointer-events: none` |
| `--band-glow-tl` | `rgba(99,102,241,0.10)` | `rgba(99,102,241,0.06)` | Top-left radial inside showcase band (`overflow: hidden`) |
| `--band-glow-br` | `rgba(52,211,153,0.07)` | `rgba(16,185,129,0.05)` | Bottom-right radial inside showcase band (`overflow: hidden`) |
| `--hm-0` | `rgba(255,255,255,0.05)` | `rgba(17,18,22,0.06)` | 0 contributions |
| `--hm-1` | `#12352B` | `#A7F3D0` | Quartile 1 |
| `--hm-2` | `#1B5A44` | `#6EE7B7` | Quartile 2 |
| `--hm-3` | `#248A65` | `#34D399` | Quartile 3 |
| `--hm-4` | `#3DCB93` | `#059669` | Quartile 4 |

### 2.3 Theme Persistence & No-Flash Initialization

| Aspect | Specification |
|---|---|
| Default theme | Dark (`data-theme="dark"` on `<html>`) |
| Storage key | `localStorage.getItem("theme")` (`"dark"` \| `"light"`) |
| Head script | Synchronous inline `<script>` in `index.html` `<head>` before stylesheets: reads `localStorage("theme")`, defaults to `"dark"`, sets `document.documentElement.dataset.theme` and `style.colorScheme`. |
| Fallback | `@supports not (backdrop-filter: blur(1px))` forces solid `--surface-1` on Nav, CV Card, and Dock. |

---

## 3. Typography

| Role | Family | Weight / Style | Size | Line Height | Tracking | Color | Notes |
|---|---|---|---|---|---|---|---|
| Hero `<h1>` | `Inter` | `600` | `clamp(3rem, 7vw, 6rem)` | `1.02` | `-0.035em` | `--ink-strong` | Max 1 `<h1>` on page |
| Hero Accent (`Engineer.`) | `Newsreader` | `400` italic | `clamp(3rem, 7vw, 6rem)` | `1.02` | `-0.02em` | `--accent-serif` | ONLY italic serif word on site; subset to `E,n,g,i,e,r,.` |
| Section `<h2>` | `Inter` | `600` | `2rem` (`32px`) | `1.20` | `-0.025em` | `--ink` | — |
| Card Title `<h3>` | `Inter` | `600` | `1.125rem` (`18px`) | `1.35` | `-0.015em` | `--ink` | — |
| Body | `Inter` | `400` / `500` | `1rem` (`16px`) | `1.60` | `-0.01em` | `--ink` / `--ink-muted` | Bio max width `58ch` |
| Small UI | `Inter` | `400` / `500` | `0.875rem` (`14px`) | `1.50` | `-0.005em` | `--ink-muted` | Nav links, meta cells, buttons |
| Mono Meta | `JetBrains Mono` | `500` | `0.75rem` (`12px`) | `1.40` | `0em` | `--ink-muted` / `--ink-subtle` | `font-variant-numeric: tabular-nums`; clock, hashes, dates |
| Mono Tags | `JetBrains Mono` | `500` | `0.6875rem` (`11px`) | `1.20` | `0.01em` | `--ink-muted` | Project tech pills |

### 3.1 Font Loading & Fallback Stacks

| Font | Package | Display | Fallback Stack | Preload |
|---|---|---|---|---|
| `Inter` | `@fontsource/inter` (400, 500, 600) | `swap` | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Preload `latin-600.woff2` & `latin-400.woff2` |
| `Newsreader` | `@fontsource/newsreader` (400-italic) | `swap` | `Georgia, "Times New Roman", serif` | Subset to `U+002E, U+0045, U+0065, U+0067, U+0069, U+006E, U+0072` (`Engineer.`) |
| `JetBrains Mono` | `@fontsource/jetbrains-mono` (500) | `swap` | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | Preload `latin-500.woff2` |

---

## 4. Shape, Spacing & Grid

### 4.1 Radius Ladder (Strict)

| Token | Value | Allowed Targets |
|---|---|---|
| `--r-band` | `24px` (`rounded-3xl`) | Showcase band, 2x2 project cards |
| `--r-card` | `16px` (`rounded-2xl`) | Heatmap panel, commit stream panel, CV card, metadata bar, hero 64px icon squircles |
| `--r-inner` | `12px` | Commit rows, 40px project icon squircles, tooltip |
| `--r-pill` | `9999px` | Nav pill, dock pill, buttons, status badges, tech tags |
| `--r-cell` | `3px` | Heatmap cells (`12px × 12px`, `3px` gap) |

### 4.2 Grid & Breakpoints

| Breakpoint | Container Max | Columns | Gutter | Page Margin | Section Gap | Hero Layout | Projects Grid |
|---|---|---|---|---|---|---|---|
| Desktop (`>=1024px`) | `1200px` | `12` | `24px` | `32px` | `96px` | Cols 1–8 text, Cols 9–12 CV card | `2 × 2` (`24px` gap) |
| Tablet (`768px–1023px`) | `100%` | `8` | `20px` | `24px` | `72px` | Stacked (1 col), CV card below metadata bar | `2 × 2` (`20px` gap) |
| Mobile (`360px–767px`) | `100%` | `4` | `16px` | `16px` | `64px` | Stacked (1 col), CV card below metadata bar | `1 × 4` (`16px` gap) |

Spacing base unit: `8px`. `<main>` bottom padding: `96px` (prevents fixed bottom dock from covering footer/content).

---

## 5. Component Specifications

### 5.1 Global Focus & Interaction Contract

| Rule | Value |
|---|---|
| Focus ring | `outline: 2px solid var(--accent-text); outline-offset: 2px;` on `:focus-visible` for every interactive element |
| Min hit target | `44px × 44px` on all icon buttons, links, and interactive triggers (via padding or min-size) |
| Transition curve | `150ms cubic-bezier(0.2, 0, 0, 1)` on `color`, `background-color`, `border-color`, `opacity`, `transform` |

---

### 5.2 `NAV` (Fixed Top Pill)

| Property | Specification |
|---|---|
| Anatomy | `<header>` fixed wrapper -> `<nav aria-label="Primary">` pill containing: Left brand link (`Mostafa Raslan`) · Center link list (`Projects`, `CV`, `Commits`, `Contact`) · Right utility group (Egypt mono clock, underlined `Resume` link, GitHub icon link, Theme toggle button). |
| Dimensions | Position: `fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 40`. Height: `56px`. Width: `min(1100px, calc(100vw - 32px))`. Padding: `0 16px 0 20px`. Radius: `9999px`. Bg: `--glass-nav` + `backdrop-filter: blur(24px)` (fallback `--surface-1`). Border: `1px solid var(--rim)`. Shadow: `--highlight`. |
| Responsive (`<=767px`) | Center links move to a horizontal scrollable strip or compact 2-row/overflow-safe layout; restrained choice: hide Egypt clock in nav on `<768px` (clock remains visible in Hero metadata bar) and keep 4 compact links (`13px`) + Theme toggle so single-row `56px` pill never wraps or clips at `360px`/`390px`. |
| States — Nav Link | `default`: `--ink-muted`, `14px`, `font-weight: 500`, `padding: 10px 12px` (`min-h: 44px`). `hover`: `--ink`. `active` (scroll-spy): `--accent-text` + `6px` circular dot (`--accent-text`) positioned `left` of label (`gap: 6px`). `focus-visible`: `2px` `--accent-text` ring, `2px` offset, `r: 9999px`. `disabled`: N/A. |
| States — `Resume` / GitHub / Theme Toggle | `Resume`: `14px`, `underline`, `underline-offset: 4px`, `--ink` (`hover`: `--accent-text`). GitHub icon (`lucide-react` `Github`, `18px`, `44×44px` hit box): `--ink-muted` -> `hover`: `--ink`. Theme toggle (`Sun`/`Moon`, `18px`, `44×44px` hit box, `r: 9999px`): `default`: transparent; `hover`: `--surface-3`; `active`: `scale(0.96)`; `focus-visible`: `2px` `--accent-text` ring; `disabled`: N/A. |
| Motion | `150ms cubic-bezier(0.2, 0, 0, 1)` on link color, toggle fill, and active dot opacity. |
| Accessibility | Landmark `<nav aria-label="Primary">`; active link uses `aria-current="location"`; theme toggle uses `aria-pressed={theme === "light"}` and `aria-label="Toggle light theme"`; skip link (`Skip to content`) precedes header, visible on `:focus-visible`. |

---

### 5.3 `HERO` (Squircles, Headline, Bio, Metadata Bar)

| Property | Specification |
|---|---|
| Anatomy | `<section id="top">` 12-col grid (`gap: 24px`). Left/Main (`cols 1–8`): 4 arcing icon squircles -> `<h1>` `"Mostafa Raslan — AI & Software *Engineer.*"` -> 2-sentence bio (`<=58ch`) -> 3-cell Metadata Bar. Right (`cols 9–12`): `CV CARD` (Section 5.4). |
| Dimensions — Squircles | Row of 4 squircles (`gap: 16px`), arcing above `<h1>` (`translateY`: `8px, 0px, 0px, 8px`; `rotate`: `-4deg, -1deg, 2deg, 4deg`). Each: `64px × 64px`, `r: 16px`, bg `--surface-3`, border `1px solid var(--rim)`, `--highlight`. Icons (`lucide-react`, `24px`, `strokeWidth: 1.5`, `--ink`): `Cpu` (AI node), `Terminal` (`>_`), `Github`, `FileText` (document). |
| Dimensions — Headline & Bio | `<h1>`: `clamp(3rem, 7vw, 6rem)`, `Inter 600`, `lh 1.02`, `tracking -0.035em`, `--ink-strong`. Italic `<em>Engineer.</em>`: `Newsreader 400 italic`, `tracking -0.02em`, `--accent-serif`. Bio: `16px / 1.6`, `--ink-muted`, `max-width: 58ch`, `margin-top: 24px`. |
| Dimensions — Metadata Bar | Inline-flex/grid 3 cells, `r: 16px`, bg `--surface-1`, border `1px solid var(--rim)`, `--highlight`, `margin-top: 32px`, `min-height: 48px`. Cell padding: `12px 16px`. Dividers: `1px solid var(--hairline)`. Cells: (1) `Egypt` (`14px` `--ink`), (2) live `HH:mm EET UTC+2` / `EEST UTC+3` (`12px` `JetBrains Mono` `tabular-nums` `--ink-muted`), (3) `8px` emerald dot (`--emerald` + `--emerald-glow`) + `Available for hire` (`14px` `--emerald-text`). Stacks cleanly to `1` col at `<=639px` with horizontal `hairline` dividers. |
| Clock Logic | Computed via `Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "shortOffset" })` + `timeZoneName: "short"` (e.g. `EET` / `EEST`), updated every `15s` via `setInterval`. Never hardcode `UTC+2`. Initial SSR/no-JS fallback renders `Cairo, Egypt (Africa/Cairo)` cleanly without broken layout. |
| States | Hero elements are static/non-interactive except `CV CARD` (5.4). Squircles are decorative (`aria-hidden="true"`). |
| Motion | One staggered load-in (`40ms` step per element: squircles -> `h1` -> bio -> metadata bar -> CV card; `180ms cubic-bezier(0.2, 0, 0, 1)`, `opacity: 0 -> 1`, `translateY(8px -> 0)`). Hero text/layout remains visible if JS is disabled (CSS animation or progressive enhancement; never `opacity: 0` without JS). Disabled under `prefers-reduced-motion: reduce`. |
| Accessibility | Single `<h1>` on page. Decorative squircles marked `aria-hidden="true"`. Live clock uses `aria-live="off"` (avoids screen-reader chatter every minute). |

---

### 5.4 `CV CARD` (Floating Document Preview)

| Property | Specification |
|---|---|
| Anatomy | `<a href="/CV_Mostafa_Raslan.pdf" target="_blank" rel="noopener">` inside hero `cols 9–12`. Contains: top CSS skeleton thumbnail (3 horizontal hairline bars simulating CV layout) + mono file name (`CV_Mostafa_Raslan.pdf`) + label (`Click to open CV`). |
| Dimensions | `width: 220px; height: 150px; padding: 16px; border-radius: 16px`. Bg: `--glass-cv` + `backdrop-filter: blur(16px)` (fallback `--surface-2`). Border: `1px solid var(--rim)`. Shadow: `--highlight`. Right-aligned in hero `cols 9–12` (`align-self: center; justify-self: end` on desktop; `justify-self: start` when stacked `<1024px`). |
| States | `default`: border `--rim`, `translate3d` drift active. `hover`: border `--rim-strong`, drift animation paused (`animation-play-state: paused`), `"Click to open CV"` shifts to `--accent-text`. `focus-visible`: `2px` `--accent-text` ring + `2px` offset, drift paused. `active`: `scale(0.98)`. `disabled`: N/A. |
| Motion | `@keyframes cv-drift`: `0% { transform: translate3d(-8px, -6px, 0); } 100% { transform: translate3d(8px, 6px, 0); }`, `9s ease-in-out infinite alternate`, `will-change: transform`. Compositor-only (`transform`/`opacity`). Disabled (`animation: none`) under `prefers-reduced-motion: reduce`. |
| Accessibility | Native `<a>` with descriptive text (`CV_Mostafa_Raslan.pdf — Click to open CV (opens PDF in new tab)` via `sr-only` suffix). Skeleton bars `aria-hidden="true"`. |

---

### 5.5 `SHOWCASE BAND` (GitHub Activity + Projects)

| Property | Specification |
|---|---|
| Anatomy | `<section id="projects">` container (`surface-1`, `r: 24px`, `1px solid var(--rim)`, `padding: 40px` desktop / `24px` tablet / `20px` mobile, `overflow: hidden`, `position: relative`). Inside: 2 ambient band glows (`--band-glow-tl`, `--band-glow-br`, `pointer-events: none`, `z-index: 0`) -> Content (`z-index: 1`): (1) Header row (`GITHUB / @Raslan07` mono label, total contributions count, `"Updated <date>"`), (2) Grid of `Heatmap Panel` + `Commit Stream Panel` (`12`-col subgrid or `7/5` split on desktop, stacked `<1024px`, `gap: 24px`), (3) `Projects 2×2` grid (`id="projects-grid"`, `margin-top: 32px`, `gap: 24px`). |

#### 5.5a `Heatmap Panel`

| Property | Specification |
|---|---|
| Anatomy | Panel (`--surface-2`, `r: 16px`, `1px solid var(--rim)`, `padding: 20px`). Top row: month labels (`Jan`–`Dec`, `11px` mono `--ink-subtle`). Body: `52 × 7` grid of cells (`12px × 12px`, `gap: 3px`, `r: 3px`), horizontally scrollable on `<768px` (`overflow-x: auto`). Bottom row: `Less` -> 5 swatch cells (`--hm-0`..`--hm-4`) -> `More` legend. |
| States — Cell | `default`: fill `--hm-0`..`--hm-4`. `hover` / `focus-visible`: `outline: 2px solid var(--accent-text); outline-offset: 1px;`, reveals floating tooltip (`--surface-3`, `1px solid var(--rim-strong)`, `r: 12px`, `padding: 6px 10px`, `12px` mono: `"<N> contributions on <YYYY-MM-DD>"`). `active`: N/A. `disabled`: N/A. |
| Motion | Tooltip fade/scale `120ms cubic-bezier(0.2, 0, 0, 1)` (`opacity` + `translateY(2px -> 0)`). |
| Accessibility | Grid wrapper has `role="img"` and `aria-label="GitHub contribution heatmap: <total> contributions in the last 52 weeks"`. Paired with a visually hidden (`sr-only`) `<table>` listing monthly/weekly totals for screen-reader navigation. Cells support keyboard arrow/tab focus or summary table fallback; tooltip is `role="tooltip"` linked via `aria-describedby`. |

#### 5.5b `Commit Stream Panel` (`#commits`)

| Property | Specification |
|---|---|
| Anatomy | Panel (`--surface-2`, `r: 16px`, `1px solid var(--rim)`, `padding: 16px`, `id="commits"`). Contains exactly 5 commit rows (`gap: 4px`). Each row (`padding: 10px 12px`, `r: 12px`, `min-height: 44px`): `GitCommitHorizontal` icon (`16px`, `--ink-muted`) · commit message (`14px`, `--ink`, `truncate`) · repo name (`12px` mono `--ink-muted`) · 7-char hash button (`12px` mono `--accent-text`, copy on click) · relative time (`12px` mono `--ink-subtle`). |
| States — Row & Hash Button | Row `default`: transparent; `hover`: `--surface-3`. Hash button `default`: `--ink-muted` / `--accent-text`, `min-h: 32px` (row/button hit target `44px` via padding); `hover`: `--accent-text`; `focus-visible`: `2px` `--accent-text` ring; `active`: `scale(0.97)`, text temporarily swaps to `"Copied"` (`--emerald-text`) for `1500ms` with `aria-live="polite"` announcement. `disabled`: N/A. |
| Motion | `150ms cubic-bezier(0.2, 0, 0, 1)` on row background and hash copy state. |
| Accessibility | Semantic `<ul>` / `<li>`. Copy hash is a `<button type="button" aria-label="Copy commit hash <hash>">`. |

#### 5.5c `Project Cards` (`2 × 2` Grid)

| Property | Specification |
|---|---|
| Anatomy | 4 cards (`--surface-2`, `r: 24px`, `1px solid var(--rim)`, `--highlight`, `padding: 24px`). Each card: `40px × 40px` icon squircle (`r: 12px`, `--surface-3`, `1px solid var(--rim)`, `20px` `lucide-react` icon) · `<h3>` Title · `<=2`-line description (`line-clamp-2`, `--ink-muted`) · pill tech tags (`11px` mono, `r: 9999px`, `padding: 4px 10px`, `--surface-3`, `1px solid var(--hairline)`) · `"GitHub ↗"` link (`14px`, `--accent-text`, `min-height: 44px`). |
| Inventory | 1. **RAG from Scratch** — Ingestion, chunking, retrieval, and generation from scratch with a stage-by-stage execution visualizer. Tags: `TypeScript`, `React 19`, `Embeddings`, `LLMs`. Repo: `[TODO: add GitHub URL]`.<br>2. **Build Your Own Shell** — `[TODO: add verified 1-2 line description]`. Tags: `[TODO]`. Repo: `[TODO: add GitHub URL]`.<br>3. **Help Me Learn** — Open-source agent skill delivering chapter lessons, recall questions, feedback, and resumable state. Tags: `Agent Skill`, `Markdown`, `Prompt Architecture`. Repo: `github.com/Raslan07/help-me-learn`.<br>4. **Foreign Exchange Currency** — `[TODO: add verified 1-2 line description]`. Tags: `[TODO]`. Repo: `[TODO: add GitHub URL]`. |
| States | `default`: `--surface-2`, border `--rim`. `hover`: `--surface-3`, border `--rim-strong`. `focus-visible` (link): `2px` `--accent-text` ring, `2px` offset. `active` (link): `opacity: 0.85`. `disabled` (`[TODO]` link): `aria-disabled="true"`, `--ink-subtle`, `cursor: not-allowed`, no navigation. |
| Motion | `150ms cubic-bezier(0.2, 0, 0, 1)` on `background-color` and `border-color`. |
| Accessibility | `<article>` per card; `"GitHub ↗"` link has `aria-label="View <Title> on GitHub (opens in new tab)"` and `min-height: 44px` hit area. |

---

### 5.6 `DOCK` (Fixed Bottom Action Pill)

| Property | Specification |
|---|---|
| Anatomy | `<aside aria-label="Quick actions">` fixed bottom pill containing: Emerald status (`8px` `--emerald` dot + `"Available for hire"` in `--emerald-text`) · ghost button `"Open CV"` (`<a>` to `/CV_Mostafa_Raslan.pdf`) · light-fill CTA `"Get in touch"` (`<a href="mailto:raslanspeed007@gmail.com">`). |
| Dimensions | `position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 40`. Height: `52px` (`padding: 4px 6px 4px 16px`, `gap: 8px`, `r: 9999px`). Bg: `--glass-dock` + `backdrop-filter: blur(24px)` (fallback `--surface-1`). Border: `1px solid var(--rim)`. Shadow: `--highlight`. Buttons: `height: 40px` (`min-h: 44px` hit box via outer touch target), `padding: 0 16px`, `r: 9999px`, `14px`, `font-weight: 500`. On `<=480px`: hide `"Available for hire"` text (keep dot or omit to prevent overflow at `360px`). |
| States — Ghost `"Open CV"` | `default`: transparent, `--ink`, `1px solid var(--rim)`. `hover`: `--surface-3`, `--rim-strong`. `focus-visible`: `2px` `--accent-text` ring. `active`: `scale(0.97)`. `disabled`: N/A. |
| States — Primary `"Get in touch"` | `default`: bg `--ink`, text `--canvas`. `hover`: bg `--ink-strong` (dark) / `#1E222B` (light). `focus-visible`: `2px` `--accent-text` ring. `active`: `scale(0.97)`. `disabled`: N/A. |
| Motion | `150ms cubic-bezier(0.2, 0, 0, 1)` on `background-color`, `border-color`, `transform`. |
| Accessibility | `<aside aria-label="Quick actions">`; `main` has `padding-bottom: 96px` so dock never obscures interactive elements or footer links. |

---

### 5.7 `FOOTER`

| Property | Specification |
|---|---|
| Anatomy | `<footer id="contact">` with `1px solid var(--hairline)` top border. Left: `© 2026 Mostafa Raslan` (`12px` mono `--ink-muted`). Center/Right: `GitHub`, `LinkedIn`, `Email` links (`14px` `--ink-muted`) + `"Back to top ↑"` button/link (`12px` mono `--ink-muted`). |
| Dimensions | `max-width: 1200px`, `padding: 32px 0 24px`, `gap: 16px`. Flex row on `>=768px`, stacked column on `<768px`. Every link/button has `min-height: 44px` hit area. |
| States | `default`: `--ink-muted`. `hover`: `--ink` (or `--accent-text` on `"Back to top ↑"`). `focus-visible`: `2px` `--accent-text` ring. `active`: `opacity: 0.8`. `disabled`: N/A. |
| Motion | `150ms cubic-bezier(0.2, 0, 0, 1)` on `color`. Smooth scroll to `#top` only when `prefers-reduced-motion: no-preference`. |
| Accessibility | `<footer>` landmark; external links include `rel="noopener noreferrer"`. |

---

## 6. Ambient Orbs & Motion System

| Element | Duration | Timing | Properties | Reduced Motion |
|---|---|---|---|---|
| Background Orbs (`2` fixed divs) | `28s` (periwinkle), `36s` (sky) | `ease-in-out infinite alternate` | `transform: translate3d(±24px, ±18px, 0)` | `animation: none` |
| CV Card Drift | `9s` | `ease-in-out infinite alternate` | `transform: translate3d(±8px, ±6px, 0)` | `animation: none` (also paused on `:hover`/`:focus-visible`) |
| Hero Load-In | `180ms` (`40ms` stagger) | `cubic-bezier(0.2, 0, 0, 1)` | `opacity`, `transform: translateY(8px -> 0)` | Immediate (`animation: none; opacity: 1`) |
| Interactive Hover/Focus | `120ms–200ms` (default `150ms`) | `cubic-bezier(0.2, 0, 0, 1)` | `opacity`, `transform`, `color`, `background-color`, `border-color` | `transition-duration: 0.01ms` |
| Scroll Animations | Forbidden | — | Nothing animates on scroll | — |

---

## 7. Data Pipeline (`GitHub`)

| Layer | Specification |
|---|---|
| Prebuild Script | `scripts/fetch-github.ts` (executed via `tsx` or Node TS runner before `vite build`). |
| Contributions Query | GitHub GraphQL API (`contributionsCollection` for user `Raslan07`) using `GITHUB_TOKEN` env var (build-time only; never shipped to client). |
| Commit Stream Query | GitHub REST Public Events API (`GET /users/Raslan07/events/public`), filtered to `PushEvent`, taking the latest 5 commits (`repo`, `message` first line, 7-char `sha`, `created_at`). |
| Output Artifact | Writes `src/data/github.json` (`updatedAt`, `totalContributions`, `weeks[52][7]`, `commits[5]`). |
| Automation | `.github/workflows/sync-github.yml`: runs on `schedule` (daily `02:00 UTC`), `push` to `main`, and `workflow_dispatch`; commits updated `src/data/github.json` or injects at build time. |
| Offline / Failure Fallback | `src/data/github.json` is committed in git as a valid snapshot fallback. If `GITHUB_TOKEN` is absent or API fails, `fetch-github.ts` logs a warning and preserves the committed snapshot so UI always renders offline and on API failure. |

---

## 8. Accessibility & Performance Targets

| Metric / Rule | Target |
|---|---|
| WCAG Conformance | `WCAG 2.2 AA` (`>=4.5:1` normal text, `>=3:1` large text & UI borders/controls) |
| Focus Management | `2px solid var(--accent-text)` + `2px` offset on every interactive element |
| Landmarks & Headings | `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`; exactly one `<h1>` |
| Lighthouse Performance | `>=95` |
| Lighthouse Accessibility | `100` |
| Cumulative Layout Shift (CLS) | `<0.02` (explicit font metrics/fallback, fixed orb/card dimensions, no late layout shifts) |
| No-JS Resilience | Hero (`h1`, bio, metadata bar, CV card) renders completely without client JS execution |

---

## 9. Forbidden List

| Forbidden Pattern | Reason |
|---|---|
| Pure `#000000` or `#FFFFFF` dark surfaces/body ink | Violates relaxed-contrast principle |
| Drop shadows (`box-shadow` with blur/spread) | Elevation is surface step + `1px` top highlight only |
| Saturated neon glows | Violates restrained color rationing |
| Gradients on text | Forbidden |
| Glass on glass | Frost (`backdrop-filter`) allowed ONLY on Nav, CV Card, and Dock |
| More than one italic serif word | `Engineer.` is the sole `Newsreader` italic token |
| Tilts beyond `±4°` | Hero squircles capped at `-4° / -1° / 2° / 4°` |
| Parallax, cursor effects, scroll-triggered animations | Forbidden |
| Emoji & stock imagery | Use `lucide-react` (`stroke 1.5`) and CSS/data visuals only |

---

## 10. Acceptance Checklist

### 10.1 Contrast Table (WCAG 2.2 AA Verified)

| Pair | Foreground | Background | Ratio | Requirement | Status |
|---|---|---|---|---|---|
| Dark `ink` on `canvas` | `#E6E8EE` | `#0B0C10` | `15.96:1` | `>=4.5:1` | PASS |
| Dark `ink` on `surface-1` | `#E6E8EE` | `#111318` | `15.17:1` | `>=4.5:1` | PASS |
| Dark `ink` on `surface-2` | `#E6E8EE` | `#171A21` | `14.21:1` | `>=4.5:1` | PASS |
| Dark `ink` on `surface-3` | `#E6E8EE` | `#1E222B` | `13.00:1` | `>=4.5:1` | PASS |
| Dark `ink-strong` on `canvas` | `#F8FAFC` | `#0B0C10` | `18.68:1` | `>=3.0:1` (large) | PASS |
| Dark `ink-muted` on `canvas` | `#9AA3B2` | `#0B0C10` | `7.68:1` | `>=4.5:1` | PASS |
| Dark `ink-muted` on `surface-1` | `#9AA3B2` | `#111318` | `7.30:1` | `>=4.5:1` | PASS |
| Dark `ink-muted` on `surface-2` | `#9AA3B2` | `#171A21` | `6.84:1` | `>=4.5:1` | PASS |
| Dark `ink-muted` on `surface-3` | `#9AA3B2` | `#1E222B` | `6.26:1` | `>=4.5:1` | PASS |
| Dark `ink-subtle` on `surface-2` | `#6B7385` | `#171A21` | `3.66:1` | Decorative only | PASS (restricted) |
| Dark `accent-text` on `surface-1` | `#8FA6FF` | `#111318` | `8.02:1` | `>=4.5:1` | PASS |
| Dark `accent-text` on `surface-2` | `#8FA6FF` | `#171A21` | `7.52:1` | `>=4.5:1` | PASS |
| Dark `accent-serif` on `canvas` | `#B8C0FF` | `#0B0C10` | `11.19:1` | `>=3.0:1` (large) | PASS |
| Dark `#FFFFFF` on `accent-fill` | `#FFFFFF` | `#2F5FE3` | `5.43:1` | `>=5.0:1` | PASS |
| Dark `emerald-text` on `surface-1` | `#6EE7B7` | `#111318` | `12.19:1` | `>=4.5:1` | PASS |
| Dark `emerald-text` on `surface-2` | `#6EE7B7` | `#171A21` | `11.42:1` | `>=4.5:1` | PASS |
| Dark Dock CTA (`canvas` on `ink`) | `#0B0C10` | `#E6E8EE` | `15.96:1` | `>=4.5:1` | PASS |
| Light `ink` on `canvas` | `#111216` | `#F3F4FA` | `17.05:1` | `>=4.5:1` | PASS |
| Light `ink` on `surface-1/2` | `#111216` | `#FFFFFF` | `18.72:1` | `>=4.5:1` | PASS |
| Light `ink-muted` on `canvas` | `#4B5563` | `#F3F4FA` | `6.89:1` | `>=4.5:1` | PASS |
| Light `ink-muted` on `surface-1/2` | `#4B5563` | `#FFFFFF` | `7.56:1` | `>=4.5:1` | PASS |
| Light `accent-text` on `surface-1/2` | `#2563EB` | `#FFFFFF` | `5.17:1` | `>=4.5:1` | PASS |
| Light `accent-text` on `canvas` | `#2563EB` | `#F3F4FA` | `4.71:1` | `>=4.5:1` | PASS |
| Light `#FFFFFF` on `accent-fill` | `#FFFFFF` | `#2563EB` | `5.17:1` | `>=5.0:1` | PASS |
| Light `emerald-text` on `surface-1/2` | `#047857` | `#FFFFFF` | `5.48:1` | `>=4.5:1` | PASS |
| Light Dock CTA (`canvas` on `ink`) | `#F3F4FA` | `#111216` | `17.05:1` | `>=4.5:1` | PASS |

### 10.2 Radius Audit

| Radius | Verified Components |
|---|---|
| `24px` | Showcase band, 2x2 project cards |
| `16px` | Heatmap panel, commit stream panel, CV card, metadata bar, hero 64px squircles |
| `12px` | Commit rows, 40px project icon squircles, heatmap tooltip |
| `9999px` | Nav pill, dock pill, buttons, badges, tech tags |
| `3px` | Heatmap cells |

### 10.3 CV Card Overlap Check (`1280px` / `1440px` / `1920px`)

| Viewport | Container Width | Cols 1–8 (`h1`/bio) | Gutter | Cols 9–12 Slot | CV Card (`220px` + `±8px` drift) | Clearance |
|---|---|---|---|---|---|---|
| `1280px` | `1200px` | `792px` | `24px` | `384px` | `236px` max span | `>=172px` |
| `1440px` | `1200px` | `792px` | `24px` | `384px` | `236px` max span | `>=172px` |
| `1920px` | `1200px` | `792px` | `24px` | `384px` | `236px` max span | `>=172px` |

### 10.4 Behavioral & A11y Gates

| Check | Acceptance Criterion |
|---|---|
| `prefers-reduced-motion: reduce` | Orbs static, CV card drift disabled, hero load-in disabled (`opacity: 1` immediately), transitions `0.01ms`, smooth scroll disabled. |
| No-JS Hero | `h1`, bio, metadata bar (static Cairo fallback), and CV card render visibly with zero JS. |
| DST-Correct Clock | `Intl.DateTimeFormat` with `timeZone: "Africa/Cairo"` dynamically outputs `EET`/`EEST` and offset (`UTC+2` or `UTC+3`). |
| Heatmap A11y Fallback | `role="img"` + descriptive `aria-label` + `sr-only` `<table>` with contribution data + keyboard-focusable tooltip (`role="tooltip"`). |

---

## 11. Implementation Phases

| Phase | Skill | Scope |
|---|---|---|
| 1. `BUILD` | `frontend-design` | Implement tokens, typography, layout, components, and `scripts/fetch-github.ts` per this `DESIGN.md`. |
| 2. `UNSLOP` | `unslop` (note: if skill missing in environment, audit manually) | Strip filler copy, verify concrete descriptions and `[TODO]` markers. |
| 3. `AUDIT` | `web-design-guidelines` | Audit UI against Web Interface Guidelines; fix every `FAIL`. |
| 4. `A11Y` | `accessibility-engineering` | Audit for WCAG 2.2 AA; verify focus rings, contrast, landmarks, heatmap fallback. |
| 5. `PERF` | `vercel-react-best-practices` | Apply client-only Vite/React rules (skip Next.js/RSC/server-side rules). |
| 6. `VERIFY` | `agent-browser` (or Playwright) | Screenshot at `360px`, `768px`, `1440px`, `1920px`; fix any overflow, wrapping, or misalignment. |
| 7. `REPORT` | — | Document spec deviations, unresolved findings, and remaining `[TODO]` items. |
