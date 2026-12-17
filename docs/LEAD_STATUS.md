# Portfolio & GitHub Ecosystem — Lead Status (`Single Source of Truth`)

- **Cập nhật lần cuối:** `2026-12-17`
- **Repo chính:** `giakietdev/portfolio` (`f:\Desktop\Documents\Web App\portfolio`)
- **Nhánh & HEAD hiện tại:** `main...origin/main` @ `25fe82e` (`docs(data): sync Antigravity v2.0.1, 77 stars & 120 tests`)
- **Production URL:** `https://giakietdev.id.vn` (Vercel project `kiet-8033/giakiet-portfolio`, latest deployment `dpl_Bd5p8HgdpVnL8QRod8s6GJfX9VZT` — `READY`)
- **Định danh thống nhất (Closed Loop):**
  - **GitHub:** `https://github.com/giakietdev` (User ID `344443578`, đã migrate hoàn toàn từ `giakiet22102006`)
  - **LinkedIn:** `https://www.linkedin.com/in/giakietdev`
  - **Email liên hệ:** `giakiet2210.work@gmail.com`
  - **Git Author (Global & Local):** `Gia Kiet <344443578+giakietdev@users.noreply.github.com>`

---

## 1. Tech Stack & Quality Guardrails

- **Framework & Runtime:** Next.js `16.5.1` (App Router, SSG + 24h ISR), React `19.3.1`, TypeScript `5.8.3` (`strict`).
- **Styling & Motion:** Tailwind CSS `4.3.5`, `motion` `15.0.2`, `lucide-react` `1.91.0`.
- **Typography hiện tại (`src/app/layout.tsx`):** `Be_Vietnam_Pro` (`600`, `700`) cho Display/Heading + `Inter` (`400`–`700`) cho Body/UI (không dùng `JetBrains_Mono`).
- **Validation & Testing:** Zod `4.6.7`, Vitest `3.1.3` (`3` test files / `13` tests pass), Playwright `1.52.0`.
- **Git Hooks & Lint:** ESLint `9.26.0`, Lefthook `1.11.13` (`.lefthook.yml`: `typecheck` + `lint` pre-commit), Commitlint `19.8.1` (`commitlint.config.mjs`: Conventional Commits, subject ≤ 65 ký tự).
- **Guardrails cứng (`tests/unit/data-integrity.test.ts`):**
  - 100% parity key giữa `src/data/locales/vi.ts` và `src/data/locales/en.ts`.
  - Cấm em-dash (`—`) và spaced en-dash (` – `) trong toàn bộ copy tĩnh (cho phép tight en-dash `1–5 ms`).
  - Không để lọt handle cũ `giakiet22102006`.

---

## 2. Những mảng đã Live & Verified trên `https://giakietdev.id.vn`

### A. Giao diện & Trải nghiệm cốt lõi
- **Song ngữ VI/EN + Dual Theme:** Mặc định **Light Editorial (`#F5F3EF`)**, chuyển **Dark Engineering (`#0E0F11`)** có script anti-FOUC trước first paint, đồng bộ giữa các tab.
- **CAD Blueprint Hero (`HeroStage.tsx`):** Nền architectural dot-grid, 4 góc CAD brackets cho khung ảnh chân dung thật (`public/images/portrait.*`), dải 3 thẻ summary chuẩn 3 tầng (HCMUTE K24, `1,100+ Automated Tests` / tổng `1,157+ test cases`, `1–5 ms` MongoDB latency).
- **Featured Case Studies (Bố cục 1-2-1 Bento + trang chi tiết `/projects/[slug]`):** Có Reading Progress Bar, ảnh chụp WebP thật cho cả 4 dự án:
  1. **TravelVN** (`https://travel-vn-kappa.vercel.app` · `giakietdev/TravelVN`) — 154 Vitest unit tests + 129-case 5-Tier API E2E + 4 Playwright specs; PostgreSQL `EXPLAIN (ANALYZE, BUFFERS)`.
  2. **VN.ITJobs** (`https://vnitjobs.me` · `giakietdev/tuyen-dung-IT`) — 754 Jest tests + 4 Playwright specs; MongoDB 10,000 postings benchmark `1–5 ms` (`IXSCAN`, `0 COLLSCAN`).
  3. **ChemVerse VN** (`https://chem-verse-vn.vercel.app` · `giakietdev/ChemVerseVN`) — 120 tests / 32 suites.
  4. **Antigravity Custom Theme Skill** (`giakietdev/antigravity-custom-theme-skill`) — Release `v2.0.1`, MIT, fallback `77★ / 8 Forks` (live sync qua GitHub REST API với ISR 24h & timeout `5s`).
- **Interactive Craft Bento (`CraftSection.tsx`):**
  - Mouse-tracked spotlight border bằng CSS variables (`--mouse-x`, `--mouse-y`, không `setState` theo `mousemove`, tôn trọng `prefers-reduced-motion`).
  - `QueryBenchmarkWidget`: chuyển live `Compound IXSCAN` vs `COLLSCAN` ổn định chiều cao (không CLS).
  - `ThemeSwatchWidget`: thử 3 preset màu cách ly ngay trong card Bento.
- **Command Palette (`Ctrl+K` / `⌘K`) & Mobile Navigation:** Hỗ trợ tìm kiếm tiếng Việt có dấu/không dấu (Unicode NFD), điều hướng bàn phím, nhảy section/case study, đổi VI↔EN, Light↔Dark, Copy Email, mở GitHub & LinkedIn; có menu nhanh cho mobile.
- **More on GitHub (`src/lib/github.ts`):** ISR 24h, tự lọc bỏ profile repo, repo archived, `portfolio` và 4 repo đã lên Case Study; chỉ render khi còn ≥ 2 repo.
- **Contact, SEO & Ops:** 1-click Copy Email + `mailto:` + GitHub + LinkedIn (`ContactSection`, `Footer`, `CommandPalette`, JSON-LD `sameAs`), `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, `/api/health`, Security Headers trong `next.config.ts`.

---

## 3. Lịch sử đồng bộ GitHub & LinkedIn (Đã hoàn tất)

| Hạng mục | Trạng thái | Bằng chứng / Ghi chú |
| :--- | :--- | :--- |
| Migrate handle `giakiet22102006` → `giakietdev` | Đã xong | Đồng bộ trên Portfolio (`62e37e6`), GitHub, LinkedIn, và `git config --global user.email` (`344443578+giakietdev@users.noreply.github.com`). |
| GitHub Profile README (`giakietdev/giakietdev`) | Đã xong | Commit `61c4109` — tiếng Anh súc tích, đồng bộ `v2.0.1` (`77★ / 8 Forks`) và ChemVerse VN (`120 tests`). |
| GitHub Profile Sidebar (`social_accounts`) | Đã xong | Đã gắn `https://www.linkedin.com/in/giakietdev`, xác nhận qua `gh api users/giakietdev/social_accounts`. |
| Pinned Repositories (4 repos) | Đã xong | `antigravity-custom-theme-skill`, `TravelVN`, `tuyen-dung-IT`, `ChemVerseVN`. |
| Repo `homepageUrl` OSS | Đã xong | `giakietdev/antigravity-custom-theme-skill` trỏ về `https://giakietdev.id.vn/projects/antigravity-custom-theme-skill`. |
| Portfolio Live Sync & Deploy | Đã xong | Commit `25fe82e` → Vercel `dpl_Bd5p8HgdpVnL8QRod8s6GJfX9VZT` (`READY`), xác minh HTTP `200` trên `/`, `/projects/antigravity-custom-theme-skill`, `/projects/chemverse-vn`. |
| Private Repos (Giữ riêng tư) | Không đụng | `Foldcraft`, `satellite-ship-detection`, `Aspect-Academy`, `mathmaster_thcs` giữ nguyên private trừ khi chủ dự án yêu cầu công khai. |

---

## 4. Điểm còn tồn đọng (Debt) & Kế hoạch tiếp theo (Tùy chọn)

1. **Doc drift nhẹ ở tài liệu cũ (Ưu tiên thấp):**
   - `docs/ARCHITECTURE.md` và `docs/DESIGN.md` vẫn còn ghi thông tin từ đợt đầu (`JetBrains Mono`, fallback `74 / 9`, `3 Case Studies`) trong khi code live đã là `Be Vietnam Pro + Inter`, fallback `77 / 8` và `4 Case Studies`. Có thể giao 1 Worker gọn cập nhật đồng bộ khi rảnh.
2. **Polish nhỏ trên `ThemeSwatchWidget` (Tùy chọn):**
   - Nhãn preset thứ 3 trong `src/components/sections/widgets/ThemeSwatchWidget.tsx` đang là `Editorial Light`; có thể đổi sang tên preset sáng chính thức của Antigravity v2.0 (`Porcelain Daylight` hoặc `Matcha Zen`) cho khớp câu chuyện sản phẩm.
3. **Bổ sung Case Study mới trong tương lai (Chờ quyết định từ chủ dự án):**
   - Khi quyết định public `Foldcraft` (Native Windows 10/11 File Explorer Companion) hoặc khi các repo chính có đợt release/benchmark lớn tiếp theo → tách Worker sync đồng bộ Portfolio + GitHub Profile.
4. **Tiện ích CLI (Tùy chọn):**
   - Refresh `gh auth refresh -s user` nếu về sau muốn sửa trực tiếp GitHub user profile (`social_accounts`) bằng CLI thay vì mở trình duyệt.
5. **Working Tree hiện tại:**
   - 2 file điều phối mới (`docs/LEAD_PLAYBOOK.md`, `docs/LEAD_STATUS.md`) vừa được khởi tạo ở local, chưa commit (chờ chỉ thị commit hoặc đợt cập nhật tiếp theo).
