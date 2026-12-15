import { ProjectCaseStudySchema } from "@/data/schema";
import type { ProjectCaseStudy } from "@/types/portfolio";

export const projects: ProjectCaseStudy[] = ProjectCaseStudySchema.array().parse([
  {
    slug: "travelvn",
    name: "TravelVN (VN.TRAVEL)",
    year: "11/2026",
    category: {
      vi: "Nền tảng đặt tour du lịch trong nước và quốc tế",
      en: "Domestic and international tour booking platform",
    },
    role: {
      vi: "Full-Stack & Frontend Engineer",
      en: "Full-Stack & Frontend Engineer",
    },
    tagline: {
      vi: "Nền tảng đặt tour du lịch trong nước và quốc tế với tìm kiếm theo hành trình, tour giờ chót, giỏ hàng đặt chỗ, thanh toán VietQR và trợ lý AI 24/7.",
      en: "Tour booking platform featuring multi-filter itinerary search, last-minute deals, wishlist and checkout flows, VietQR payment, and an AI travel assistant.",
    },
    summary: {
      vi: "Xây dựng trọn vẹn từ giao diện khám phá tour độ tin cậy cao với nhận diện 3B, Member Splash 60fps và AI streaming (@google/genai) đến lược đồ PostgreSQL/Prisma, bảo chứng bởi 141 Vitest unit tests, 129 kịch bản 5-Tier API E2E, 4 Playwright specs và benchmark EXPLAIN (ANALYZE, BUFFERS).",
      en: "Built end-to-end from a high-trust travel storefront with adaptive 3B branding, 60fps Member Splash, and @google/genai SSE streaming to a relational PostgreSQL and Prisma data layer, backed by 141 Vitest unit tests, 129 5-Tier API E2E cases, 4 Playwright specs, and EXPLAIN (ANALYZE, BUFFERS) benchmarks.",
    },
    problem: {
      vi: "Các trang đặt tour du lịch thường bị nặng giao diện, khó theo dõi số chỗ còn lại của tour giờ chót và thiếu đồng bộ giữa trạng thái giỏ hàng, mã ưu đãi với dữ liệu đơn đặt chỗ.",
      en: "Travel booking storefronts frequently feel cluttered, hide remaining seat inventory on last-minute deals, and drift out of sync between cart state, promo codes, and booking records.",
    },
    solution: {
      vi: "Triển khai ứng dụng Next.js App Router + TypeScript + Tailwind CSS với thanh tìm kiếm theo điểm đến, ngày khởi hành và số khách, tích hợp luồng tra cứu đơn, thanh toán VietQR và quản lý tồn kho tour qua Prisma + PostgreSQL.",
      en: "Engineered a Next.js App Router, TypeScript, and Tailwind CSS platform featuring destination/date/guest search, order lookup, VietQR checkout, and Prisma + PostgreSQL tour inventory management.",
    },
    engineeringFocus: [
      {
        vi: "Xây dựng luồng tìm kiếm tour đa tiêu chí (điểm đến, lịch khởi hành, số lượng khách), mục Tour Giờ Chót hiển thị số chỗ còn lại và hệ thống mã giảm giá.",
        en: "Implemented multi-criteria tour search (destination, departure date, traveler count), last-minute seat availability, and promo code workflows.",
      },
      {
        vi: "Chuẩn hóa kiểu dữ liệu xuyên suốt từ lược đồ Prisma (tour, lịch khởi hành, đơn đặt chỗ) đến các component React bằng TypeScript nghiêm ngặt.",
        en: "Enforced end-to-end type safety from Prisma relational models (tours, departures, bookings) through server handlers to React UI.",
      },
      {
        vi: "Tích hợp danh sách yêu thích, tra cứu đơn hàng, thanh toán VietQR, thanh điều hướng Mega-Menu 4 mục gọn nhẹ, Member Splash Screen 60fps (Coastal Teal) và trợ lý tư vấn hành trình AI streaming qua @google/genai Interactions API.",
        en: "Integrated wishlist persistence, booking lookup, VietQR transfer checkout, a streamlined 4-item Mega-Menu with a 60fps Coastal Teal Member Splash Screen, and SSE AI itinerary streaming via the @google/genai Interactions API.",
      },
      {
        vi: "Xây dựng bộ kiểm thử đa tầng gồm 141 Vitest unit tests, 129 kịch bản 5-Tier API E2E và 4 Playwright browser E2E specs (Desktop & Mobile Chrome), kết hợp đo PostgreSQL EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi.",
        en: "Built a multi-layer automated suite with 141 Vitest unit tests, 129 5-Tier API E2E cases, and 4 Playwright browser E2E specs (Desktop & Mobile Chrome), alongside PostgreSQL EXPLAIN (ANALYZE, BUFFERS) benchmarks for 6 core OTA queries.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Chọn PostgreSQL + Prisma kèm benchmark EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi",
          en: "PostgreSQL and Prisma verified with EXPLAIN (ANALYZE, BUFFERS) across 6 core OTA queries",
        },
        rationale: {
          vi: "Dữ liệu tour, lịch khởi hành, số chỗ còn lại và đơn đặt hàng mang tính quan hệ chặt, cần toàn vẹn giao dịch khi nhiều khách đặt cùng lúc và kiểm chứng kế hoạch thực thi thực tế qua EXPLAIN (ANALYZE, BUFFERS).",
          en: "Tours, scheduled departures, remaining seats, and bookings are tightly relational, requiring transactional guarantees under concurrent checkouts and verified execution plans via EXPLAIN (ANALYZE, BUFFERS).",
        },
        tradeoff: {
          vi: "Đòi hỏi quản lý schema migration kỷ luật ngay từ đầu thay vì thay đổi cấu trúc tự do như cơ sở dữ liệu tài liệu.",
          en: "Requires disciplined schema migrations up front rather than ad-hoc document shapes.",
        },
      },
      {
        title: {
          vi: "Kiến trúc hợp nhất Next.js App Router triển khai trên Vercel",
          en: "Unified Next.js App Router architecture deployed on Vercel",
        },
        rationale: {
          vi: "Kết hợp trang danh mục tour render từ server để tối ưu SEO du lịch cùng các route xử lý đơn hàng và trợ lý AI trong một codebase TypeScript thống nhất.",
          en: "Combines server-rendered catalog pages for travel SEO with booking and AI assistant routes inside one shared TypeScript repository.",
        },
        tradeoff: {
          vi: "Hàm serverless không giữ kết nối dài hạn nên cần cấu hình connection pooling và giới hạn timeout chặt chẽ tới PostgreSQL.",
          en: "Stateless serverless routes require deliberate PostgreSQL connection pooling and strict timeout budgets.",
        },
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Vitest", "Playwright"],
    metrics: [
      {
        label: {
          vi: "Kiểm thử tự động",
          en: "Automated test suite",
        },
        value: "270+ cases + 4 E2E",
        context: {
          vi: "Gồm 141 Vitest unit tests, 129 kịch bản 5-Tier API E2E và 4 Playwright browser E2E specs (Desktop & Mobile) chạy kiểm chứng toàn luồng đặt tour.",
          en: "141 Vitest unit tests, 129 5-Tier API E2E cases, and 4 Playwright browser E2E specs (Desktop & Mobile) verifying end-to-end booking flows.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Benchmark PostgreSQL",
          en: "PostgreSQL query benchmark",
        },
        value: "6 core OTA queries",
        context: {
          vi: "Đo kế hoạch thực thi và bộ đệm thực tế bằng EXPLAIN (ANALYZE, BUFFERS) cho 6 truy vấn OTA cốt lõi.",
          en: "Measured real query plans and buffer hits with EXPLAIN (ANALYZE, BUFFERS) across 6 core OTA queries.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Trạng thái vận hành",
          en: "Production deployment",
        },
        value: "Live",
        context: {
          vi: "Đang vận hành trực tiếp trên Vercel tại travel-vn-kappa.vercel.app.",
          en: "Running live on Vercel at travel-vn-kappa.vercel.app.",
        },
        verified: true,
      },
    ],
    links: {
      live: "https://travel-vn-kappa.vercel.app",
      repo: "https://github.com/giakiet22102006/TravelVN",
    },
    preview: {
      image: "/images/projects/travelvn.webp",
      alt: {
        vi: "Ảnh chụp thực tế giao diện nền tảng du lịch TravelVN (VN.TRAVEL)",
        en: "Live desktop interface capture of the TravelVN (VN.TRAVEL) tour booking platform",
      },
      aspect: "16/10",
    },
  },
  {
    slug: "vn-itjobs",
    name: "VN.ITJobs",
    year: "10/2026",
    category: {
      vi: "Nền tảng tuyển dụng IT và việc làm Developer Việt Nam",
      en: "Full-stack Vietnam IT recruitment platform",
    },
    role: {
      vi: "Full-Stack Web Engineer",
      en: "Full-Stack Web Engineer",
    },
    tagline: {
      vi: "Nền tảng tuyển dụng IT tích hợp AI Matching đối chiếu CV PDF với mô tả công việc, lọc đa tiêu chí, tra cứu lương thị trường và đồng bộ lịch phỏng vấn .ics.",
      en: "IT recruitment platform combining PDF CV-to-JD AI matching, multi-criteria filtering, market salary lookup, and .ics interview calendar sync.",
    },
    summary: {
      vi: "Vận hành trên tên miền riêng vnitjobs.me dưới dạng ứng dụng Express/Pug SSR kiêm Installable PWA, đạt độ trễ truy vấn MongoDB 1–5 ms trên 10,000 tin tuyển dụng (IXSCAN, 0 COLLSCAN) và kiểm chứng bằng 754 Jest test cases (67 suites) cùng 4 Playwright E2E specs (5 lượt chạy Desktop & Mobile).",
      en: "Operated live on vnitjobs.me as an Express/Pug SSR platform and Installable PWA, achieving 1–5 ms MongoDB query latency across 10,000 listings (IXSCAN, 0 COLLSCAN) and verified by 754 Jest test cases (67 suites) plus 4 Playwright E2E specs (5 Desktop & Mobile runs).",
    },
    problem: {
      vi: "Ứng viên IT mất nhiều thời gian rà từng tin tuyển dụng theo kỹ năng, mức lương và địa điểm, trong khi hệ thống tuyển dụng phải bảo vệ chặt đường biên RBAC và tránh quét toàn bảng (COLLSCAN) khi tập dữ liệu tăng lớn.",
      en: "Software engineers waste hours sifting through listings by stack, salary, and city, while recruitment platforms must enforce strict RBAC boundaries and avoid full collection scans (COLLSCAN) as listings scale.",
    },
    solution: {
      vi: "Xây dựng ứng dụng Express + Pug SSR + Tailwind CSS v4 trên MongoDB tối ưu chỉ mục ghép (IXSCAN, 0 COLLSCAN) hỗ trợ lọc việc làm đa chiều, tích hợp AI Matching phân tích CV PDF, xuất lịch phỏng vấn .ics, nhận diện logo vector A1 và trải nghiệm Installable PWA (offline fallback, CSS View Transitions, standalone splash).",
      en: "Built an Express, Pug SSR, and Tailwind CSS v4 platform on MongoDB tuned with compound indexes (IXSCAN, 0 COLLSCAN) supporting multi-criteria job filtering, PDF CV AI matching, downloadable .ics interview invites, A1 vector brand identity, and an Installable PWA (offline fallback, CSS View Transitions, standalone splash).",
    },
    engineeringFocus: [
      {
        vi: "Thiết kế chỉ mục ghép trên MongoDB giúp bộ lọc đa tiêu chí (thành phố, từ khóa, chuyên môn, kỹ năng) đạt độ trễ 1–5 ms trên tập benchmark 10,000 tin tuyển dụng với IXSCAN và 0 COLLSCAN.",
        en: "Engineered compound MongoDB indexes so multi-criteria filtering (city, keyword, engineering track, tech stack) sustains 1–5 ms latency across 10,000 benchmarked postings using IXSCAN with 0 COLLSCAN.",
      },
      {
        vi: "Xây dựng luồng xác thực phân quyền RBAC giữa ứng viên/nhà tuyển dụng, đối chiếu CV PDF và đồng bộ lịch phỏng vấn .ics, kiểm chứng bởi 754 Jest test cases (67 suites, gồm RBAC và red-team security) cùng 4 Playwright E2E specs (5 lượt chạy Desktop & Mobile).",
        en: "Built candidate/recruiter RBAC auth, PDF CV AI matching, and .ics calendar sync, verified by 754 Jest test cases across 67 suites (including RBAC and red-team security) plus 4 Playwright E2E specs (5 Desktop & Mobile runs).",
      },
      {
        vi: "Nâng cấp trải nghiệm Installable PWA (offline fallback, CSS View Transitions, thanh tiến trình GPU, màn hình splash standalone và tối ưu iOS PWA) song song với vận hành Docker trên tên miền vnitjobs.me (DNS, HTTPS) và cổng /docs.",
        en: "Shipped an Installable PWA (offline fallback, CSS View Transitions, GPU progress bar, standalone brand splash, and iOS PWA polish) alongside Dockerized live operations on vnitjobs.me (DNS, TLS) and a /docs portal.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Chỉ mục ghép MongoDB (IXSCAN, 0 COLLSCAN) thay vì lọc phía client hoặc quét toàn bảng",
          en: "MongoDB compound indexing (IXSCAN, 0 COLLSCAN) over collection scans",
        },
        rationale: {
          vi: "Giữ kích thước phản hồi gọn nhẹ và đảm bảo truy vấn lọc nhiều chiều trên 10,000 tin tuyển dụng duy trì ổn định trong khoảng 1–5 ms mà không rơi vào COLLSCAN.",
          en: "Keeps network payloads compact and guarantees multi-predicate filtering across 10,000 job postings stays within 1–5 ms without falling back to COLLSCAN.",
        },
        tradeoff: {
          vi: "Chỉ mục ghép làm tăng chi phí ghi và dung lượng RAM cho B-Tree index, đòi hỏi sắp xếp đúng thứ tự khóa ESR (Equality, Sort, Range) theo mẫu truy vấn thật.",
          en: "Compound indexes add write amplification and RAM overhead on index trees, requiring careful ESR (Equality, Sort, Range) key ordering matched to real query shapes.",
        },
      },
      {
        title: {
          vi: "Đường biên RBAC phía server kết hợp 67 Jest suites gồm cả kịch bản red-team security",
          en: "Server-enforced RBAC boundary backed by 67 Jest suites including red-team security",
        },
        rationale: {
          vi: "Giữ các trang danh sách việc làm và công ty tải nhanh, thân thiện SEO nhờ Express/Pug SSR, đồng thời chặn truy cập chéo vai trò ở tầng server và khóa chặt bằng 754 Jest test cases cùng 4 Playwright E2E specs (5 lượt chạy Desktop & Mobile).",
          en: "Keeps public listings fast and indexable via Express/Pug SSR while enforcing strict role isolation on mutations, continuously verified by 754 Jest test cases (including red-team security) and 4 Playwright E2E specs (5 Desktop & Mobile runs).",
        },
        tradeoff: {
          vi: "Tăng kỷ luật cập nhật bộ test mỗi khi thay đổi quyền hạn hoặc cấu trúc API, đổi lại loại bỏ rủi ro rò rỉ dữ liệu âm thầm giữa ứng viên và nhà tuyển dụng.",
          en: "Requires updating security and RBAC test suites whenever endpoints evolve, eliminating silent authorization regressions between candidates and employers.",
        },
      },
    ],
    stack: ["Node.js", "Express", "Pug SSR", "Tailwind CSS", "MongoDB", "PWA", "Docker", "Jest", "Playwright"],
    metrics: [
      {
        label: {
          vi: "Kiểm thử tự động & bảo mật",
          en: "Automated & security tests",
        },
        value: "754 Jest + 5 E2E",
        context: {
          vi: "754 Jest test cases trên 67 suites (gồm RBAC và red-team security) cùng 4 Playwright E2E specs (5 lượt chạy Desktop & Mobile).",
          en: "754 Jest test cases across 67 suites (covering RBAC and red-team security) plus 4 Playwright E2E specs (5 Desktop & Mobile runs).",
        },
        verified: true,
      },
      {
        label: {
          vi: "Độ trễ truy vấn MongoDB",
          en: "MongoDB query latency",
        },
        value: "1–5 ms",
        context: {
          vi: "Benchmark 10,000 tin tuyển dụng trên MongoDB sử dụng IXSCAN, đạt 0 COLLSCAN.",
          en: "Benchmarked across 10,000 MongoDB job postings using IXSCAN with 0 COLLSCAN.",
        },
        verified: true,
      },
      {
        label: {
          vi: "Tên miền vận hành",
          en: "Custom production domain",
        },
        value: "vnitjobs.me",
        context: {
          vi: "Nền tảng tuyển dụng IT full-stack đang hoạt động thực tế cùng AI Matching và cổng /docs.",
          en: "Full-stack IT job platform live on a custom domain with AI matching and a /docs portal.",
        },
        verified: true,
      },
    ],
    links: {
      live: "https://vnitjobs.me",
      repo: "https://github.com/giakiet22102006/tuyen-dung-IT",
    },
    preview: {
      image: "/images/projects/vnitjobs.webp",
      alt: {
        vi: "Ảnh chụp thực tế giao diện nền tảng tuyển dụng IT VN.ITJobs",
        en: "Live desktop interface capture of the VN.ITJobs recruitment platform",
      },
      aspect: "16/10",
    },
  },
  {
    slug: "antigravity-custom-theme-skill",
    name: "Antigravity Custom Theme Skill",
    year: "11/2026",
    category: {
      vi: "Dự án mã nguồn mở, CDP Theme Engine & AI Agent Skill",
      en: "Open-source CDP Theme Engine & AI Agent Skill",
    },
    role: {
      vi: "Tác giả và người duy trì chính",
      en: "Creator and sole maintainer",
    },
    tagline: {
      vi: "Engine tùy biến giao diện 60fps không dùng live blur qua Chrome DevTools Protocol (CDP) và AI Agent Skill mã nguồn mở, đạt 75 stars và 9 forks trên GitHub.",
      en: "Zero-live-blur 60fps glassmorphic theme engine over Chrome DevTools Protocol (CDP) and drop-in AI Agent Skill, reaching 75 stars and 9 forks on GitHub.",
    },
    summary: {
      vi: "Kết hợp daemon WebSocket thuần trên Node 22+, kỹ thuật pre-baked offscreen canvas giúp cuộn mượt 60fps trong Electron và bộ cài 1-click đa nền tảng Windows, macOS, Linux.",
      en: "Combines a zero-dependency Node 22+ native WebSocket daemon, pre-baked offscreen canvas rendering for 60fps Electron scrolling, and 1-click cross-platform installers.",
    },
    problem: {
      vi: "Dùng CSS backdrop-filter: blur() trực tiếp trong môi trường Electron gây tụt khung hình mạnh khi cuộn trang, đồng thời lớp nền tùy chỉnh thường đè hỏng khung trình duyệt nhúng dạng split-view.",
      en: "Applying live CSS backdrop-filter: blur() inside Electron causes severe scroll frame drops, while naive custom theme overlays break embedded split-view Chromium panes.",
    },
    solution: {
      vi: "Thiết kế kiến trúc Zero Live Blur kết xuất sẵn lớp kính trên offscreen canvas (syncPrebakedGlass), tự động phát hiện khung split-browser để đục lỗ bằng evenodd clip-path, và điều phối runtime qua daemon CDP dùng native WebSocket của Node 22+.",
      en: "Engineered a Zero Live Blur pipeline using pre-baked offscreen canvas textures (syncPrebakedGlass), split-browser detection via evenodd clip-path cutouts, and a Node 22+ native WebSocket CDP daemon.",
    },
    engineeringFocus: [
      {
        vi: "Tối ưu hiệu năng GPU: thay thế toàn bộ live backdrop-filter blur bằng offscreen canvas đã làm mờ sẵn cùng lớp scrim gradient để giữ ổn định 60fps khi cuộn.",
        en: "GPU performance tuning: replaced live backdrop-filter blur with pre-baked offscreen canvas textures and gradient scrims to sustain 60fps scrolling.",
      },
      {
        vi: "Xử lý tương thích split-view trình duyệt bằng cơ chế phát hiện vùng nhúng (data-has-browser-hole) và cắt cửa sổ hiển thị bằng evenodd clip-path.",
        en: "Solved split-browser compatibility by detecting embedded browser bounds (data-has-browser-hole) and carving an evenodd clip-path cutout.",
      },
      {
        vi: "Đóng gói song song cả CDP daemon chạy nền đa hệ điều hành (Windows PowerShell/Batch, macOS LaunchAgent, Linux systemd) lẫn chuẩn AI Agent Skill dễ cài đặt.",
        en: "Shipped dual packaging as a cross-platform background daemon (Windows PowerShell/Batch, macOS LaunchAgent, Linux systemd) and a plug-and-play AI Agent Skill.",
      },
    ],
    architectureDecisions: [
      {
        title: {
          vi: "Pre-baked Offscreen Canvas thay vì CSS backdrop-filter: blur() trực tiếp",
          en: "Pre-baked offscreen canvas over live CSS backdrop-filter blur",
        },
        rationale: {
          vi: "Tránh việc GPU phải tính lại bộ lọc Gaussian blur trên từng frame khi người dùng cuộn danh sách dài hoặc mở nhiều panel Electron.",
          en: "Eliminates per-frame GPU Gaussian blur recomputation during long scrolls and multi-pane Electron compositing.",
        },
        tradeoff: {
          vi: "Cần tái kết xuất canvas mỗi khi người dùng đổi hình nền, kích thước cửa sổ hoặc chế độ sáng/tối thay vì tự động theo CSS thuần.",
          en: "Requires re-baking the offscreen canvas on wallpaper changes, viewport resizes, or light/dark theme switches.",
        },
      },
      {
        title: {
          vi: "Dùng native WebSocket của Node >= 22 và script biên dịch payload gọn nhẹ",
          en: "Node >= 22 native WebSocket daemon with compiled payload over heavy npm runtime",
        },
        rationale: {
          vi: "Loại bỏ hàng trăm gói phụ thuộc ngoài, giúp người dùng cài đặt 1-click trên Windows/macOS/Linux và dễ dàng kiểm tra mã nguồn mở trước khi chạy.",
          en: "Avoids heavy third-party dependency trees, enabling 1-click installation across Windows/macOS/Linux and fast security inspection.",
        },
        tradeoff: {
          vi: "Yêu cầu môi trường có Node >= 22 và phải tự xử lý logic reconnect/verify CDP (scripts/verify_cdp.js) thay vì dùng thư viện bọc sẵn.",
          en: "Requires Node >= 22 and explicit CDP reconnection and verification handling (scripts/verify_cdp.js).",
        },
      },
    ],
    stack: ["JavaScript", "Chrome DevTools Protocol", "Node.js WebSocket", "Canvas API", "CSS clip-path", "Python"],
    metrics: [
      {
        label: {
          vi: "GitHub Stars",
          en: "GitHub Stars",
        },
        value: "75+",
        context: {
          vi: "Số liệu tự động đồng bộ từ GitHub API mỗi 24 giờ với mốc dự phòng đã xác minh (giấy phép MIT).",
          en: "Synced automatically from the GitHub API every 24 hours with a verified fallback (MIT License).",
        },
        verified: true,
      },
      {
        label: {
          vi: "GitHub Forks",
          en: "GitHub Forks",
        },
        value: "9+",
        context: {
          vi: "Được cộng đồng lập trình viên fork, tùy biến preset và triển khai đa nền tảng.",
          en: "Forked and customized directly by developers across Windows, macOS, and Linux.",
        },
        verified: true,
      },
    ],
    links: {
      repo: "https://github.com/giakiet22102006/antigravity-custom-theme-skill",
    },
    preview: {
      image: "/images/projects/antigravity-theme.webp",
      alt: {
        vi: "Ảnh chụp thực tế preset WLOP Cosmic của Antigravity Custom Theme Skill với lớp kính 60fps không dùng live blur",
        en: "Live capture of the Antigravity Custom Theme Skill WLOP Cosmic preset with 60fps pre-baked glass rendering",
      },
      aspect: "16/10",
    },
    githubRepo: {
      owner: "giakiet22102006",
      repo: "antigravity-custom-theme-skill",
      fallbackStars: 75,
      fallbackForks: 9,
    },
  },
]);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
