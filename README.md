# Nguyễn Gia Kiệt — Portfolio Website

Personal Hub & Engineering Portfolio của **Nguyễn Gia Kiệt (`@giakiet22102006`)**, sinh viên K24 CNTT tại HCMUTE, định vị **Frontend & Full-Stack Web Engineer**.

## Highlights

- **Light Editorial (Default) + Dark Engineering (Toggle):** Chuyển đổi tức thì không FOUC, đồng bộ `<meta name="color-scheme">` và tuân thủ tương phản WCAG AA (>= 4.5:1).
- **Song ngữ VI / EN:** Chuyển đổi tức thì, bảo đảm khớp 100% khóa dịch bằng TypeScript và Vitest.
- **Static-First Architecture (Next.js 16 App Router + Tailwind CSS v4):** Phục vụ HTML tiền dựng tĩnh qua Vercel CDN kèm ISR 24h cho thống kê GitHub với fallback an toàn.
- **Engineering Discipline:** ESLint guardrails, Zod data validation, Security Headers (`CSP`, `HSTS`, `X-Frame-Options`), GitHub Actions CI, Vitest unit tests và Playwright E2E.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

## Documentation

- [Design System](docs/DESIGN.md)
- [System Architecture & Runbook](docs/ARCHITECTURE.md)
- [Project Brief](PROJECT_BRIEF.md)
