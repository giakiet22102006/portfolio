# Architecture — Nguyễn Gia Kiệt Portfolio (`giakiet-portfolio`)

Tài liệu kỹ thuật bàn giao theo chuẩn `vibe-web-architecture`, mô tả cách hệ thống vận hành từ trình duyệt người dùng tới lớp build/CDN của Vercel, biên bảo mật và hướng dẫn vận hành hàng ngày.

---

## 1. System Diagram

```mermaid
flowchart LR
    Visitor["Recruiter / Developer Browser"] -->|"HTTPS"| Edge["Vercel Edge CDN + Security Headers (next.config.ts)"]
    Edge -->|"HIT Static HTML + RSC"| Pages["Pre-rendered Routes (/, /projects/[slug])"]
    Edge -->|"Background ISR (24h TTL)"| GitHubClient["src/lib/github.ts (Node 24 Runtime)"]
    GitHubClient -->|"HTTPS Timeout 5s"| GitHubAPI["GitHub REST API (repos/giakiet22102006/...)"]
    GitHubAPI -.->|"403 / 429 / Timeout -> Fallback (74 / 9)"| Pages
    Pages -->|"Minimal Client Islands"| Islands["LocaleProvider, ThemeToggle, CopyEmailButton, MotionReveal"]
    Visitor -->|"GET /api/health"| Health["src/app/api/health/route.ts -> 200 OK JSON"]
```

---

## 2. Codebase Map

| Đường dẫn | Trách nhiệm chính |
| :--- | :--- |
| `src/app/layout.tsx` | Root layout, nạp `Be Vietnam Pro` + `JetBrains Mono` qua `next/font/google`, script anti-FOUC đồng bộ `<meta name="color-scheme">` + `data-theme`, JSON-LD `Person`, `LocaleProvider`. |
| `src/app/globals.css` | Design Tokens Light Editorial (`:root`) và Dark Engineering (`[data-theme="dark"]`), kỷ luật 3 bậc cỡ chữ thân trang, `overflow-x: clip`, và reduced-motion opt-in. |
| `src/app/page.tsx` | Server Component trang chủ (ISR 24h), tự động phát hiện ảnh chân dung thật trong `public/images/portrait.*`, fetch live GitHub Stars/Forks và render 5 khối nội dung chính. |
| `src/app/projects/[slug]/page.tsx` | Trang phân tích kỹ thuật từng Case Study (`generateStaticParams` + `generateMetadata`), trình bày Problem, Solution, Implementation Focus, Architecture Trade-offs và Verified Proof. |
| `src/app/api/health/route.ts` | Healthcheck endpoint trả JSON `200 OK` (`Cache-Control: no-store`) dùng cho giám sát uptime và Playwright `webServer` readiness. |
| `src/app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts` | Tự động sinh ảnh OpenGraph 1200×630, `robots.txt` và `sitemap.xml` theo biến môi trường `NEXT_PUBLIC_SITE_URL`. |
| `src/data/schema.ts`, `profile.ts`, `projects.ts` | Single Source of Truth toàn bộ dữ liệu hồ sơ và 3 Case Studies, kiểm định cấu trúc ngay lúc build/test bằng Zod. |
| `src/data/locales/{vi,en}.ts` | Từ điển song ngữ VI/EN ép khớp 100% key bằng TypeScript interface `Dictionary` và Vitest test. |
| `src/lib/github.ts` | Fetch thống kê repo GitHub có `AbortSignal.timeout(5000)`, ISR `revalidate: 86400`, và cơ chế rơi về số liệu dự phòng xác minh (`74 / 9`) khi bị rate-limit. |
| `src/lib/assets.ts` | Kiểm tra `public/images/portrait.{webp,jpg,jpeg,png}` lúc build/render để tự chuyển từ khung placeholder sang ảnh chân dung thật mà không phải sửa code. |
| `next.config.ts` | Cấu hình Security Headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) và tối ưu ảnh AVIF/WebP. |

---

## 3. Under-the-Hood Walkthrough

### Luồng 1: Chống FOUC khi bật/tắt Light Editorial ↔ Dark Engineering
1. SSR trả HTML với `<meta name="color-scheme" content="light">` và mặc định `:root` là bảng màu Light Editorial (`#F5F3EF`).
2. Trước lần paint đầu tiên của trình duyệt, inline script đồng bộ trong `src/app/layout.tsx` đọc `localStorage.getItem('portfolio-theme')` (bọc `try/catch`). Nếu người dùng từng chọn `"dark"`, script lập tức gán `document.documentElement.dataset.theme = "dark"` và cập nhật `<meta name="color-scheme" content="dark">`.
3. `src/app/globals.css` bắt cả `[data-theme="dark"]` lẫn `:root:has(> head > meta[name="color-scheme"][content="dark"])` để đổi đồng bộ toàn bộ custom properties lẫn thanh cuộn native của trình duyệt.
4. `src/components/ui/ThemeToggle.tsx` lắng nghe sự kiện `window` `'storage'` để đồng bộ theme tức thì nếu người dùng mở nhiều tab song song.

### Luồng 2: Tải trang chủ & đồng bộ số liệu GitHub an toàn (SSG + ISR)
1. `src/app/page.tsx` khai báo `export const revalidate = 86_400` (24 giờ).
2. Khi build hoặc tái tạo nền trên Vercel, `fetchGitHubRepoStats()` gọi GitHub REST API với giới hạn `5s` timeout.
3. Nếu GitHub API trả `200 OK` đúng định dạng, hàm trả số `stars` / `forks` mới nhất (`Math.max` với mốc xác minh). Nếu gặp `403`/`429` rate-limit hoặc mất mạng, hàm ghi log cảnh báo có ngữ cảnh và trả về fallback (`74 / 9`) — trang vẫn render tĩnh hoàn hảo, không crash build.

---

## 4. Security & Bottleneck Radar

### Các lớp bảo vệ hiện tại
- **Zero-DB / Zero-Form Attack Surface:** Không có database, không có form nhận dữ liệu công khai, không xử lý mật khẩu hay session cookie — triệt tiêu hoàn toàn SQLi, CSRF và spam bot.
- **HTTP Security Headers (`next.config.ts`):** Đã gắn `Content-Security-Policy`, `Strict-Transport-Security` (2 năm + preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, và tắt header `X-Powered-By`.
- **Input/Data Boundary:** Toàn bộ dữ liệu dự án, URL ngoài và từ điển đều được kiểm định qua Zod schema và unit tests trước khi build.

### Điểm nghẽn đầu tiên nếu mở rộng về sau & cách xử lý
- **GitHub API Rate Limit (60 req/giờ không token):** Với ISR 24h chỉ gọi ~1 lần/ngày nên gần như không chạm trần; nhưng nếu về sau hiển thị 10+ repo, cần thêm biến môi trường `GITHUB_TOKEN` (read-only public scope) trên Vercel Environment Variables để nâng trần lên 5,000 req/giờ.
- **Số lượng bài viết / Case Study tăng mạnh (> 15 bài):** Khi chuyển sang viết blog kỹ thuật dài, có thể tách phần nội dung văn bản sang MDX tĩnh mà giữ nguyên toàn bộ layout và schema hiện tại.

---

## 5. Operations Runbook

### Chạy local & kiểm thử
```powershell
pnpm install
pnpm dev              # Chạy local tại http://localhost:3000
pnpm lint             # Kiểm tra ESLint guardrails
pnpm typecheck        # Kiểm tra TypeScript strict
pnpm test             # Chạy Vitest unit tests (data integrity + GitHub fallback)
pnpm build            # Build production tĩnh
pnpm test:e2e         # Chạy Playwright E2E trên Desktop (1440x900) & Mobile (390x844)
```

### Cập nhật ảnh chân dung thật & ảnh chụp dự án
- **Ảnh chân dung thật:** Chỉ cần thả file `portrait.webp` (hoặc `portrait.jpg` / `portrait.png`, tỉ lệ gợi ý `4:5`) vào `public/images/` rồi rebuild — `src/lib/assets.ts` sẽ tự động ưu tiên hiển thị ảnh thật thay cho khung placeholder.
- **Ảnh chụp màn hình dự án:** Thay thế các file trong `public/images/projects/` (hoặc cập nhật đường dẫn `preview.image` trong `src/data/projects.ts`).

### Xử lý sự cố nhanh
- **Ảnh mới không hiện hoặc bị cache cũ:** Xóa thư mục `.next` và chạy lại `pnpm build`.
- **CSP chặn tài nguyên mới thêm (VD: analytics hoặc ảnh domain ngoài):** Mở `next.config.ts` và bổ sung đúng domain vào chỉ thị `img-src` / `script-src` tương ứng, tuyệt đối không hạ về `*`.
- **Kiểm tra nhanh healthcheck & headers (Windows PowerShell):**
  ```powershell
  curl.exe -sS --max-time 10 http://localhost:3000/api/health
  curl.exe -sI --max-time 10 http://localhost:3000/
  ```
