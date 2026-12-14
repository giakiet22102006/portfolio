# Design System: Nguyễn Gia Kiệt — Personal Hub & Engineering Portfolio

**Art Direction:** Hybrid of **Warm Architectural Light Editorial** (default) and **Precision Dark Engineering** (toggle), combining Aonnoy Sengupta's Light/Dark design-engineer contrast, Harry Atkins' disciplined 1px Swiss hairline grid, and Frank Bach's natural editorial case-study storytelling and human portrait warmth.

---

## 1. 5-Line Direction & Atmosphere

- **Product:** Bilingual (VI/EN) personal engineering hub and case-study portfolio for Nguyễn Gia Kiệt (`@giakiet22102006`), Frontend & Full-Stack Web Engineer targeting VN tech internships/fresher roles and global GitHub visitors.
- **Character:** Calm, architectural, exact, human.
- **World:** Archival cotton drafting paper on a drafting table (Light Editorial) flipping to anodized dark-slate studio aluminum at night (Dark Engineering).
- **Moments:** (1) Full-width architectural Hero integrating bold Vietnamese-native typography with an editorial real-portrait frame; (2) Generous wide-format Case Study showcases featuring real desktop/mobile captures of TravelVN, VN.ITJobs, and Antigravity Custom Theme Skill.
- **Signature:** Hairline `1px` architectural rules framing every structural band, a live single-line utility bar (`VI/EN` + `Light/Dark` switches with tactile keycap styling), and one deliberate **Signal Vermilion** accent used strictly for primary actions and active states.

---

## 2. Color Palette & Roles (WCAG AA >= 4.5:1 Verified)

### Light Editorial (Default `:root`)
- **Warm Drafting Paper (`#F5F3EF`)** — Primary page canvas (`--bg-canvas`). Soft architectural warmth without beige muddiness.
- **Stone Vellum (`#EBE8E1`)** — Secondary surface (`--bg-surface`) for project showcase frames, subtle interactive hover bands, and portrait mattes.
- **Elevated Paper (`#FFFFFF`)** — Crisp elevated surface (`--bg-elevated`) for sticky scrolled header backdrop and active segmented toggle pills.
- **Archival Charcoal (`#141413`)** — Primary ink (`--ink-primary`) for headlines, wordmark, and primary body text (contrast > 16:1 on `#F5F3EF`).
- **Graphite Slate (`#4A4844`)** — Secondary ink (`--ink-secondary`) for supporting paragraphs and narrative copy (contrast ~8.1:1).
- **Weathered Ash (`#625F59`)** — Muted ink (`--ink-muted`) for timestamps, technical metadata, and subtle labels (contrast ~5.6:1, passes AA).
- **Drafting Hairline (`rgba(20, 20, 19, 0.12)`)** — Quiet structural 1px borders (`--border-hairline`) and hover border (`rgba(20, 20, 19, 0.24)` via `--border-strong`).
- **Signal Vermilion (`#B8350E`)** — Sole deliberate accent (`--accent`) for primary CTA fills, active text links, and focus highlights (contrast ~6.5:1 on `#F5F3EF`; white `#FFFFFF` ink on `#B8350E` = ~6.1:1). Hover: `#992B0A` (`--accent-hover`).

### Dark Engineering (`[data-theme="dark"]`)
- **Anodized Ink (`#0E0F11`)** — Primary page canvas (`--bg-canvas`). Neutral deep engineering charcoal with zero purple/blue neon tint.
- **Machined Slate (`#16181C`)** — Secondary surface (`--bg-surface`) for showcase frames and recessed panels.
- **Carbon Panel (`#1D2026`)** — Elevated surface (`--bg-elevated`) for scrolled header and active segmented controls.
- **Warm Chalk (`#F2F0EC`)** — Primary ink (`--ink-primary`, contrast > 16:1 on `#0E0F11`).
- **Brushed Pewter (`#B5B1AA`)** — Secondary ink (`--ink-secondary`, contrast ~9.4:1).
- **Titanium Muted (`#8E8A83`)** — Muted ink (`--ink-muted`, contrast ~5.8:1, passes AA).
- **Etched Hairline (`rgba(242, 240, 236, 0.12)`)** — Structural 1px borders (`--border-hairline`) and hover border (`rgba(242, 240, 236, 0.26)` via `--border-strong`).
- **Signal Ember (`#F06435`)** — Sole accent (`--accent`) calibrated for dark surfaces (contrast ~6.1:1 on `#0E0F11`; dark `#0E0F11` ink on `#F06435` button = ~6.1:1). Hover: `#FF7A4D` (`--accent-hover`).

---

## 3. Typography Rules (Vietnamese-Native + 3-Size Body Discipline)

- **Strictly 2 Font Families** (loaded via `next/font/google` with `vietnamese` + `latin` subsets, `display: "swap"`):
  1. **Primary Display & UI Sans:** `Be Vietnam Pro` (`--font-sans`, weights `400`, `500`, `600`, `700`) — engineered natively for Vietnamese diacritics so stacked marks (`ệ`, `ữ`, `ộ`, `ắ`) remain razor-sharp at display and body sizes.
  2. **Technical Mono:** `JetBrains Mono` (`--font-mono`, weights `400`, `500`) — reserved strictly for GitHub handle (`@giakiet22102006`), route paths, keycaps, and tabular technical timestamps.
- **Scale & Hierarchy:**
  - **Exempt Hero `<h1>`:** `clamp(2.5rem, 6vw, 4.75rem)`, weight `600`, line-height `1.04`, letter-spacing `-0.035em`, `overflow-wrap: break-word; min-width: 0`.
  - **Exempt Navbar Wordmark:** `1.125rem` (`18px`), weight `600`, letter-spacing `-0.02em` (noticeably stronger than `14px` nav links).
  - **Body Step 1 (`--text-heading`):** `1.75rem` (`28px`, responsive `clamp(1.5rem, 2.4vw, 1.875rem)`), weight `600`, line-height `1.2`, letter-spacing `-0.025em` — section `<h2>` titles.
  - **Body Step 2 (`--text-body`):** `1rem` (`16px`), weight `400` (`500` for `<h3>` & subheadings), line-height `1.65`, measure `<= 65ch` — all prose paragraphs, bullet lists, and card titles (differentiated via weight & ink role, never random intermediate sizes).
  - **Body Step 3 (`--text-sm`):** `0.875rem` (`14px`), weight `400`/`500`, line-height `1.5` — metadata, nav links, buttons, captions. Zero text `< 13px` above the fold.
- **Rules:** Sentence case everywhere; `font-variant-numeric: tabular-nums` on all numbers/metrics/years; zero eyebrow kickers above headings; zero `<br><em>` italic word splits; zero fake `01`/`02` numbering.

---

## 4. Component Stylings

- **Header:** Single compact horizontal bar (`64px` height), borderless at `y = 0` so the canvas bleeds to the top edge, transitioning smoothly to a crisp elevated backdrop + `1px` bottom hairline once scrolled. Contains Brand Wordmark, 3 concise anchor links (`Dự án`, `Hành trình`, `Liên hệ` / `Work`, `Journey`, `Contact`), and connected segmented toggles for `VI | EN` and `Light | Dark`.
- **Buttons & Controls:**
  - **Primary CTA:** Gently rounded architectural rectangle (`6px` radius), filled with `--accent` (`--bg-canvas` or crisp `#FFFFFF` ink calibrated for >= 6:1 contrast), height `44px`, horizontal padding `20px`, at most **one** primary CTA per content band.
  - **Segmented Toggles (VI/EN, Theme):** Connected pill-less architectural track (`6px` outer radius, `4px` inner active pill = `outer - padding`), `1px` hairline border, crisp `:focus-visible` ring (`2px solid var(--accent)`, `2px` offset).
- **Case Study Frames (Zero Nested Card Cages):** Separated by generous whitespace (`64px–96px`) and `1px` top/bottom hairline rules. Wide editorial split (`minmax(0, 1.35fr)` real project screenshot frame on `--bg-surface` with `10px` outer / `6px` inner radius + `minmax(0, 1fr)` structured narrative: title, 2-sentence problem/outcome, plain typographic stack list, verified proof line, and direct link to Case Study detail + live site).
- **Portrait Frame:** Natural `4:5` editorial frame with subtle `1px` hairline border and warm matte surface (`--bg-surface`), integrating Kiệt's real photo (`public/images/portrait.*`) with clean caption metadata and zero cheesy circular glowing borders.
- **Icons:** Exclusively `lucide-react` (`16px–18px`, `strokeWidth={1.5}`, `currentColor`). Zero emojis as icons.

---

## 5. Layout Principles & Calibrated Motion

- **Grid & Container:** Centered architectural container (`max-width: 1160px`, horizontal padding `24px` mobile / `40px` desktop), `overflow-x: clip` on `html, body` (never `hidden`, never `100vw`), `4px` spacing grid across all margins, paddings, and gaps.
- **Motion Craft:**
  - Interactive transitions: `180ms cubic-bezier(0.22, 1, 0.36, 1)` targeting explicit properties only (`color`, `background-color`, `border-color`, `opacity`, `transform`) — **never** `transition: all`.
  - Scroll reveals: Calm `14px` upward settle + opacity fade triggered once in viewport; headline always visible at rest (`opacity: 1` SSR fallback) and all animations collapse cleanly under `@media (prefers-reduced-motion: reduce)`.
