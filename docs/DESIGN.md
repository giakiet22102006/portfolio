# Design System: Nguyễn Gia Kiệt | Crisp Daylight Studio & Kinetic Craft

**Art Direction:** Hybrid of **Crisp Daylight Studio** (default light canvas) and **Deep Carbon-Slate** (dark toggle), pairing clean Swiss architectural hairline discipline with purposeful GPU-composited kinetic motion and authentic engineering evidence.

---

## 1. 5-Line Direction & Atmosphere

- **Product:** Bilingual (VI/EN) personal engineering hub and technical case-study portfolio for Nguyễn Gia Kiệt (`@giakietdev`), Frontend & Full-Stack Web Engineer targeting VN tech internships/fresher roles and global GitHub visitors.
- **Character:** Crisp, architectural, energetic yet restrained, evidence-driven.
- **World:** High-clarity daylight drafting studio (`#FAFAFA` porcelain-zinc canvas with dual-temperature ambient mesh) transitioning cleanly to deep Carbon-Slate (`#0B0E14`) at night.
- **Moments:** (1) Kinetic CAD Blueprint Hero with rotating bilingual headline phrases, hand-drawn SVG underline, rAF pointer parallax, and floating telemetry pills; (2) Dual-Row Kinetic Marquee pairing inline Tech Stack SVGs with verified proof signals; (3) Balanced 1-2-1 Case Study Bento covering TravelVN, VN.ITJobs, ChemVerse VN, and Antigravity Custom Theme Skill; (4) Interactive Craft Bento with live MongoDB benchmark and isolated Theme Swatch preview.
- **Signature:** Animated `28×28` CAD `<BrandMark />` SVG (`K` monogram + registration corners + Signal Vermilion dot, synced 1:1 with `src/app/icon.svg`), hairline `1px` architectural rules, `2px` GPU route progress bar, and a calibrated **Tri-Tone Semantic Accent System** (Vermilion-Orange, Electric Sky, Signal Emerald).

---

## 2. Color Palette & Roles (WCAG AA >= 4.5:1 Verified)

### Crisp Daylight Studio (Default `:root`)

| Token | Hex / Value | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FAFAFA` | Primary page canvas | Base |
| `--bg-surface` | `#F4F4F5` | Recessed frames, marquee band, toggle tracks | Subtle step |
| `--bg-elevated` | `#FFFFFF` | Cards, scrolled header, active pills | Elevated |
| `--ink-primary` | `#09090B` | Headlines, wordmark, primary copy | `19.06:1` vs canvas |
| `--ink-secondary` | `#3F3F46` | Supporting paragraphs, nav items | `10.01:1` vs canvas |
| `--ink-muted` | `#52525B` | Metadata, timestamps, subtle labels | `7.41:1` canvas / `7.03:1` surface |
| `--border-hairline` | `rgba(9, 9, 11, 0.10)` | Quiet structural `1px` dividers | Structural |
| `--border-strong` | `rgba(9, 9, 11, 0.22)` | Hover & active frame borders | Structural |
| `--accent` | `#C2410C` (hover `#9A3412`) | Primary CTA, rotating phrase, active links | `4.96:1` canvas / `5.18:1` white ink |
| `--accent-sky` | `#0369A1` (soft `#E0F2FE`) | Architectural coordinates, education, forks | `5.68:1` canvas / `5.17:1` on soft |
| `--accent-emerald` | `#047857` (soft `#ECFDF5`) | Availability pill, test coverage, IXSCAN bar | `5.25:1` canvas / `5.21:1` on soft |

### Deep Carbon-Slate (`[data-theme="dark"]`)

| Token | Hex / Value | Role | Verified Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0B0E14` | Primary dark canvas | Base |
| `--bg-surface` | `#121620` | Recessed frames and marquee band | Subtle step |
| `--bg-elevated` | `#181E2B` | Elevated cards and active controls | Elevated |
| `--ink-primary` | `#F4F4F5` | Primary dark-mode ink | `17.57:1` vs canvas |
| `--ink-secondary` | `#B4BAC6` | Supporting narrative copy | `9.92:1` vs canvas |
| `--ink-muted` | `#8D96A6` | Secondary metadata and captions | `6.48:1` canvas / `6.07:1` surface |
| `--border-hairline` | `rgba(244, 244, 245, 0.10)` | Etched `1px` structural borders | Structural |
| `--border-strong` | `rgba(244, 244, 245, 0.24)` | Hover & active frame borders | Structural |
| `--accent` | `#FB713C` (hover `#FF8A5C`) | Primary CTA, accent highlights | `6.93:1` canvas / `6.93:1` dark ink |
| `--accent-sky` | `#38BDF8` (soft `rgba(56,189,248,0.12)`) | Coordinates, secondary highlights | `9.02:1` vs canvas |
| `--accent-emerald` | `#34D399` (soft `rgba(52,211,153,0.12)`) | Availability, IXSCAN speed bar | `10.05:1` vs canvas |

---

## 3. Typography Rules (Vietnamese-Native + 3-Size Body Discipline)

- **Strictly 2 Web Font Families** (loaded via `next/font/google` with `latin` + `vietnamese` subsets, `display: "swap"`; zero `JetBrains Mono` network font):
  1. **Display & Headings (`--font-display`):** `Be Vietnam Pro` (`600`, `700`) for Hero `<h1>`, section `<h2>`, case study headings, and wordmark so stacked Vietnamese diacritics (`ệ`, `ữ`, `ộ`, `ắ`) render razor-sharp.
  2. **Body & UI (`--font-sans`):** `Inter` (`400`, `500`, `600`, `700`) for prose, navigation, metrics, and buttons.
  3. **Code Snippets (`--font-mono`):** Native OS monospace stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) used sparingly for technical callouts (such as `syncPrebakedGlass()`).
- **Scale & Hierarchy:**
  - **Hero `<h1>` (`.text-hero`):** `clamp(2.15rem, 4.3vw, 3.45rem)`, weight `700`, line-height `1.25`, letter-spacing `-0.025em`, `text-wrap: balance`.
  - **Section `<h2>` (`.text-section-heading`):** `clamp(1.5rem, 2.4vw, 1.875rem)`, weight `700`, line-height `1.26`, letter-spacing `-0.02em`.
  - **Body (`.text-body-scale`):** `1rem` (`16px`), line-height `1.65`.
  - **Meta / Controls (`.text-meta-scale`):** `0.875rem` (`14px`), line-height `1.5`.
- **Copy Discipline:** Sentence case everywhere, `font-variant-numeric: tabular-nums` on numbers, zero em-dashes (`—`) or spaced en-dashes (` – `) in static copy (tight numeric ranges like `1–5 ms` permitted).

---

## 4. Component Stylings

- **Header + `<BrandMark />`:** Sticky `64px` top bar housing the animated `28×28` (`viewBox="0 0 64 64"`) `<BrandMark />` SVG (`K` monogram + CAD registration corners + Signal Vermilion dot, synced 1:1 with `src/app/icon.svg` including `prefers-color-scheme: dark`), primary nav links, `CommandPalette` (`Ctrl+K` / `⌘K`), mobile drawer button, `LanguageToggle` (`VI | EN`), and `ThemeToggle`.
- **Hero Stage (`HeroStage.tsx`):** Dual-temperature `.hero-atmosphere-mesh` layered under `.bg-architectural-grid`, Emerald availability pill, rotating 3-phrase bilingual headline with gradient hand-drawn SVG underline, CAD blueprint `4:5` portrait frame with `requestAnimationFrame` mouse parallax (`--px`/`--py`) and 2 desktop-only floating telemetry pills (`1,157+ Tests`, `1–5 ms IXSCAN`), plus 3-card grounding strip with tri-tone semantic dots.
- **Dual-Row Kinetic Marquee (`PortfolioMarqueeBand.tsx`):** Hairline-bordered band between Hero and Work. Row 1 scrolls 12 core stack pills with crisp inline `20×20` `<TechLogo />` SVGs (`38s`); Row 2 scrolls 7 bilingual verified proof metrics in reverse (`46s`). Automatically pauses on `:hover` / `:focus-within` and collapses to a static wrapped list under `prefers-reduced-motion: reduce`.
- **Featured Case Studies (`FeaturedCaseStudies.tsx`):** Balanced 1-2-1 Bento layout for 4 verified case studies (`TravelVN`, `VN.ITJobs`, `ChemVerse VN`, `Antigravity Custom Theme Skill v2.0.1`) with real WebP captures and live GitHub stats (`77★ / 8 Forks` fallback).
- **Interactive Craft Bento (`CraftSection.tsx`):**
  - `SpotlightCard`: mouse-tracked `1px` border highlight via `--mouse-x`/`--mouse-y` CSS variables (zero React re-renders).
  - `QueryBenchmarkWidget`: live `COLLSCAN` (Vermilion warning bar) vs `Compound IXSCAN` (Emerald speed bar, `1–5 ms`) comparison with zero CLS.
  - `ThemeSwatchWidget`: isolated 60fps mini-preview toggling `Midnight Obsidian`, `WLOP Cosmic`, and `Porcelain Daylight` (`#FAFAFA` + `#C2410C`).

---

## 5. Motion Craft & Accessibility Guardrails

- **Physics-Based Easing:** `--ease-out-expo` (`cubic-bezier(0.22, 1, 0.36, 1)`) and `--ease-spring` (`linear(...)` spring curve with `cubic-bezier(0.34, 1.56, 0.64, 1)` fallback via `@supports`).
- **Compositor-Only Keyframes:** All animations target `transform`, `opacity`, or tiny inline SVG `stroke-dashoffset` (`pf-brand-monogram-in`, `pf-brand-pop`, `pf-word-swap`, `pf-scribble-draw`, `pf-marquee-x`, `pf-page-enter`).
- **Opt-In Reduced Motion:** Every spatial or looping animation lives inside `@media (prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce`, marquees collapse into static wrapped lists without clones, Hero stays pinned on accent phrase `[0]`, pointer parallax resets to `0px`, and benign color transitions remain intact (no global `0.01ms !important` nuke).
- **Forced Colors (`@media (forced-colors: active)`):** Atmospheric meshes and dot grids hide cleanly while borders and focus outlines adopt `CanvasText` / `Highlight`.
