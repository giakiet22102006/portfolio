# Architecture — Nguyễn Gia Kiệt Portfolio (`giakiet-portfolio`)

Tài liệu kỹ thuật theo chuẩn `vibe-web-architecture`, mô tả cách hệ thống vận hành từ trình duyệt người dùng tới lớp build/CDN của Vercel, kiến trúc GPU Kinetic Motion, biên bảo mật và hướng dẫn vận hành hàng ngày.

---

## 1. System Diagram

```mermaid
flowchart LR
    Visitor["Recruiter / Developer Browser"] -->|"HTTPS"| Edge["Vercel Edge CDN + Security Headers (next.config.ts)"]
    Edge -->|"HIT Static HTML + RSC"| Pages["Pre-rendered Routes (/, /projects/[slug])"]
    Edge -->|"Background ISR (24h TTL)"| GitHubClient["src/lib/github.ts (Node 24 Runtime)"]
    GitHubClient -->|"HTTPS Timeout 5s"| GitHubAPI["GitHub REST API (repos/giakietdev/...)"]
    GitHubAPI -.->|"403 / 429 / Timeout -> Fallback (77 / 8)"| Pages
    Pages -->|"Client Islands & Kinetic Engine"| Islands["RouteProgressBar, Header/BrandMark, HeroStage, PortfolioMarqueeBand, Craft Widgets, CommandPalette"]
    Visitor -->|"GET /api/health"| Health["src/app/api/health/route.ts -> 200 OK JSON"]
```

---

## 2. Codebase Map

| Đường dẫn | Trách nhiệm chính |
| :--- | :--- |
| `src/app/layout.tsx` | Root layout, nạp `Be Vietnam Pro` (`600`, `700`) + `Inter` (`400`–`700`) qua `next/font/google` (không tải `JetBrains Mono`), script anti-FOUC đồng bộ `<meta name="color-scheme">` + `data-theme`, JSON-LD `Person`, mount `<RouteProgressBar />` và `LocaleProvider`. |
| `src/app/template.tsx` | Route transition wrapper mỏng bọc `.pf-page-enter` (`220ms` GPU fade-up, opt-in `prefers-reduced-motion: no-preference`, `backwards` fill). |
| `src/app/globals.css` | Design Tokens **Crisp Daylight Studio** (`:root`, `#FAFAFA` + `#C2410C`/`#0369A1`/`#047857`) và **Deep Carbon-Slate** (`[data-theme="dark"]`, `#0B0E14` + `#FB713C`/`#38BDF8`/`#34D399`), `.hero-atmosphere-mesh`, `--ease-spring: linear(...)`, keyframes GPU, và `@media (forced-colors: active)`. |
| `src/app/page.tsx` | Server Component trang chủ (ISR 24h), tự động phát hiện ảnh chân dung thật qua `resolvePortraitSrc()`, fetch song song GitHub Stats + danh sách repo công khai và render 7 khối: `HeroStage`, `PortfolioMarqueeBand`, `FeaturedCaseStudies`, `MoreOnGitHub`, `CraftSection`, `JourneySection`, `ContactSection`. |
| `src/app/projects/[slug]/page.tsx` | Trang phân tích kỹ thuật từng Case Study (`generateStaticParams` + `generateMetadata`) kèm `ReadingProgressBar` cố định dưới Header. |
| `src/components/ui/BrandMark.tsx` | Pure inline SVG `28×28` (`viewBox="0 0 64 64"`) mang chữ monogram `K` + CAD registration corners + chấm tròn Signal Vermilion, đồng bộ 1:1 hình học và bảng màu với `src/app/icon.svg`, animate thuần CSS GPU không tốn JS runtime. |
| `src/components/motion/RouteProgressBar.tsx` | Thanh tiến độ chuyển trang `2px` (`z-60`, `top: 0`) điều khiển qua DOM `data-state="idle|loading|done"` + `usePathname()`, `0` React re-render. |
| `src/components/motion/KineticMarquee.tsx` | Component marquee ngang GPU dùng `translate3d(-50%, 0, 0)`, strip `tabIndex` trên bản clone `aria-hidden`, tự dừng khi `:hover` / `:focus-within` và xếp tĩnh khi `prefers-reduced-motion: reduce`. |
| `src/components/icons/TechLogo.tsx` | Bộ 12 SVG icon kỹ thuật tự vẽ trên lưới `20×20` (Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, MongoDB, Prisma, Docker, Vitest, Playwright, GitHub Actions), 0 network request. |
| `src/components/sections/HeroStage.tsx` | Hero 2 cột tích hợp xoay vòng 3 cụm song ngữ (reset đồng bộ về `[0]` khi đổi `locale`), nét gạch mực SVG, khung ảnh CAD rAF micro-parallax (`--px`/`--py`), và 2 floating pills desktop-only (`1,157+ Tests`, `1–5 ms IXSCAN`). |
| `src/components/sections/PortfolioMarqueeBand.tsx` | Dải Dual-Row Kinetic Marquee nằm giữa Hero và Featured Case Studies (hàng 1 Tech Stack `38s`, hàng 2 Verified Proof ngược chiều `46s`, tự dừng khi hover/focus). |
| `src/components/sections/CraftSection.tsx` & `widgets/` | Bento 12 cột với `SpotlightCard`, `QueryBenchmarkWidget` (Emerald IXSCAN `1–5 ms` vs Vermilion COLLSCAN), và `ThemeSwatchWidget` (`Midnight Obsidian`, `WLOP Cosmic`, `Porcelain Daylight`). |
| `src/components/ui/CommandPalette.tsx` | Bảng lệnh `Ctrl+K` / `⌘K` hỗ trợ tìm kiếm tiếng Việt bỏ dấu (Unicode NFD), điều hướng Case Studies, đổi VI/EN và Light/Dark. |
| `src/data/schema.ts`, `profile.ts`, `projects.ts` | Single Source of Truth toàn bộ hồ sơ và 4 Case Studies (`TravelVN`, `VN.ITJobs`, `ChemVerse VN`, `Antigravity Custom Theme Skill v2.0.1`), kiểm định bằng Zod. |
| `src/data/locales/{vi,en}.ts` | Từ điển song ngữ VI/EN ép khớp 100% key bằng TypeScript `Dictionary` và Vitest (`data-integrity.test.ts`). |
| `src/lib/github.ts` | Fetch thống kê repo GitHub và danh sách `MoreOnGitHub` với `AbortSignal.timeout(5000)`, ISR `revalidate: 86400`, và fallback xác minh (`77 / 8`) khi gặp rate-limit. |
| `src/app/icon.svg` | SVG Favicon (`viewBox="0 0 64 64"`, `rx="14"`) đồng bộ 1:1 monogram `K` + CAD registration corners + chấm Signal Vermilion với `<BrandMark />`, nhúng `@media (prefers-color-scheme: dark)` chuyển `#09090B/#FAFAFA` ↔ `#181E2B/#F4F4F5`. |
| `src/app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `api/health/route.ts` | Sinh ảnh OpenGraph 1200×630 theo bảng màu Crisp Daylight Studio (kèm `ChemVerse VN` và `77+ Stars`), `robots.txt`, `sitemap.xml`, và healthcheck `200 OK`. |
| `next.config.ts` | Security Headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) và cấu hình tối ưu ảnh AVIF/WebP. |

---

## 3. Under-the-Hood Walkthrough

### Luồng 1: Chống FOUC giữa Crisp Daylight Studio ↔ Deep Carbon-Slate
1. SSR trả HTML với `<meta name="color-scheme" content="light">` và mặc định `:root` là bảng màu Crisp Daylight Studio (`#FAFAFA`).
2. Trước lần paint đầu tiên, inline script đồng bộ trong `src/app/layout.tsx` đọc `localStorage.getItem('portfolio-theme')` (bọc `try/catch`). Nếu người dùng từng chọn `"dark"`, script gán `document.documentElement.dataset.theme = "dark"` và cập nhật `<meta name="color-scheme" content="dark">`.
3. `src/app/globals.css` bắt cả `[data-theme="dark"]` lẫn `:root:has(> head > meta[name="color-scheme"][content="dark"])` để đổi đồng bộ toàn bộ CSS tokens, `<BrandMark />` và thanh cuộn native.
4. `src/lib/theme.ts` lắng nghe sự kiện `storage` để đồng bộ tức thì giữa các tab trình duyệt.

### Luồng 2: Tải trang chủ & đồng bộ số liệu GitHub (SSG + ISR 24h)
1. `src/app/page.tsx` khai báo `export const revalidate = 86_400` và chạy `Promise.all` fetch đồng thời stats của `antigravity-custom-theme-skill` và danh sách repo công khai (`MoreOnGitHub`) để tránh server waterfall.
2. `fetchGitHubRepoStats()` gọi GitHub REST API với `AbortSignal.timeout(5000)`. Nếu thành công, trả `Math.max` với mốc xác minh (`77 / 8`); nếu gặp `403`/`429` hoặc timeout, ghi log cảnh báo và rơi về fallback `77 / 8` mà không vỡ build.

### Luồng 3: GPU Compositor Kinetic Engine (Zero Pointer Re-Renders)
1. **Route Transition:** `RouteProgressBar` gắn listener capture-phase trên `document`, chỉ ghi `barRef.current.dataset.state` (`loading` → `done` → `idle`) và chạy `transform: scaleX()` trên compositor; `template.tsx` re-mount nhẹ `220ms` ở mỗi chuyển route.
2. **Hero Rotating Headline & CAD Parallax:** Chỉ số cụm từ xoay vòng được neo cùng `locale` trong state nên khi bấm `VI ↔ EN`, React lập tức render phần tử `[0]` ở cùng frame (không flaky E2E). Khung ảnh CAD theo dõi `pointerType === "mouse"` trong `requestAnimationFrame` và ghi trực tiếp `--px` / `--py` lên DOM ref (`0` React re-render).
3. **Kinetic Marquee & Reduced Motion:** Toàn bộ animation nằm trong `@media (prefers-reduced-motion: no-preference)` và tự tạm dừng khi `:hover` / `:focus-within`. Khi người dùng bật `prefers-reduced-motion: reduce`, bản clone ẩn (`display: none`), track wrap tĩnh, và Hero giữ nguyên cụm `[0]`.

---

## 4. Security & Bottleneck Radar

### Các lớp bảo vệ hiện tại
- **Zero-DB / Zero-Form Attack Surface:** Không có database, không có form nhận dữ liệu công khai, không xử lý mật khẩu hay session cookie — triệt tiêu SQLi, CSRF và spam bot.
- **HTTP Security Headers (`next.config.ts`):** `Content-Security-Policy`, `Strict-Transport-Security` (2 năm + preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, tắt `X-Powered-By`.
- **Data & Copy Guardrails:** Zod schemas + `tests/unit/data-integrity.test.ts` chặn lệch key VI/EN, chặn em-dash (`—`) / spaced en-dash (` – `), và chặn lọt handle cũ `giakiet22102006`.

### Điểm nghẽn nếu mở rộng & hướng xử lý
- **GitHub API Rate Limit (60 req/giờ không token):** Với ISR 24h hầu như không chạm trần; nếu mở rộng nhiều repo hơn về sau, bổ sung `GITHUB_TOKEN` (read-only public scope) trên Vercel Environment Variables để nâng lên 5,000 req/giờ.
- **Tăng số lượng Case Study (> 15 bài):** Có thể tách phần bài viết dài sang MDX tĩnh trong khi giữ nguyên Zod schema và hệ thống routing hiện tại.

---

## 5. Operations Runbook

### Chạy local & kiểm thử toàn diện
```powershell
pnpm install
pnpm dev              # Chạy local tại http://localhost:3000
pnpm typecheck        # Kiểm tra TypeScript strict
pnpm lint             # Kiểm tra ESLint guardrails
pnpm test             # Chạy Vitest unit tests (data integrity + search + GitHub fallback)
pnpm build            # Build production tĩnh
pnpm test:e2e         # Chạy Playwright E2E trên Desktop (1440x900) & Mobile (390x844)
```

### Kiểm tra nhanh healthcheck & headers (Windows PowerShell)
```powershell
curl.exe -sS --max-time 10 http://localhost:3000/api/health
curl.exe -sI --max-time 10 http://localhost:3000/
```
