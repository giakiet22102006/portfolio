import {
  MilestoneSchema,
  ProfileSchema,
  SkillGroupSchema,
} from "@/data/schema";
import type { Milestone, Profile, SkillGroup } from "@/types/portfolio";

export const profile: Profile = ProfileSchema.parse({
  fullName: "Nguyễn Gia Kiệt",
  shortName: "Gia Kiệt",
  handle: "@giakiet22102006",
  email: "giakiet2210.work@gmail.com",
  location: {
    vi: "TP. Hồ Chí Minh, Việt Nam",
    en: "Ho Chi Minh City, Vietnam",
  },
  role: {
    vi: "Kỹ sư Frontend & Full-Stack Web",
    en: "Frontend & Full-Stack Web Engineer",
  },
  university: {
    vi: "Sinh viên K24 Công nghệ Thông tin, HCMUTE",
    en: "Computer Science / IT Undergraduate (K24), HCMUTE",
  },
  portrait: {
    src: "/images/portrait.webp",
    alt: {
      vi: "Ảnh chân dung Nguyễn Gia Kiệt",
      en: "Portrait of Nguyen Gia Kiet",
    },
    caption: {
      vi: "Nguyễn Gia Kiệt, HCMUTE K24",
      en: "Nguyen Gia Kiet, HCMUTE K24",
    },
  },
  links: {
    github: "https://github.com/giakiet22102006",
    emailMailto: "mailto:giakiet2210.work@gmail.com",
  },
});

export const skillGroups: SkillGroup[] = SkillGroupSchema.array().parse([
  {
    id: "frontend-craft",
    title: {
      vi: "Giao diện và trải nghiệm người dùng",
      en: "Interface craft and frontend systems",
    },
    summary: {
      vi: "Xây dựng hệ thống component dễ bảo trì, chữ rõ nét, tương thích thiết bị di động và giữ chỉ số Core Web Vitals ổn định.",
      en: "Building maintainable component systems, disciplined typography, responsive layouts, and predictable Core Web Vitals.",
    },
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "HTML5 & Accessibility",
    ],
  },
  {
    id: "fullstack-data",
    title: {
      vi: "Backend, cơ sở dữ liệu và độ tin cậy",
      en: "Backend, database design, and reliability",
    },
    summary: {
      vi: "Thiết kế luồng dữ liệu có kiểm tra đầu vào chặt chẽ, tối ưu chỉ mục trên PostgreSQL lẫn MongoDB và bảo vệ đường biên xác thực RBAC.",
      en: "Designing validated API contracts, tuning PostgreSQL and MongoDB indexes, and enforcing explicit RBAC authentication boundaries.",
    },
    items: [
      "Node.js",
      "PostgreSQL & Prisma ORM",
      "MongoDB (IXSCAN Indexing)",
      "REST API & Route Handlers",
      "Zod Validation",
      "RBAC & Security Hardening",
    ],
  },
  {
    id: "testing-ops",
    title: {
      vi: "Kiểm thử tự động và vận hành thực tế",
      en: "Automated testing and production operations",
    },
    summary: {
      vi: "Đưa quy trình kiểm thử, linter và kiểm tra bảo mật vào đường ống CI để mỗi bản phát hành đều kiểm chứng được bằng dữ liệu thật.",
      en: "Wiring unit, end-to-end tests, lint guardrails, and security header checks into CI so every release ships with evidence.",
    },
    items: [
      "Jest & Vitest (1,006+ cases)",
      "Playwright E2E",
      "GitHub Actions CI",
      "Vercel Deployment",
      "Security Headers (CSP/HSTS)",
      "Git & Open-Source Workflow",
    ],
  },
]);

export const milestones: Milestone[] = MilestoneSchema.array().parse([
  {
    id: "oss-author",
    period: {
      vi: "2026",
      en: "2026",
    },
    title: {
      vi: "Tác giả dự án mã nguồn mở",
      en: "Open-source author",
    },
    organization: "antigravity-custom-theme-skill",
    description: {
      vi: "Phát hành công cụ tùy biến giao diện đạt 74 stars và 9 forks trên GitHub, duy trì tài liệu cài đặt rõ ràng và tiếp nhận phản hồi trực tiếp từ cộng đồng lập trình viên.",
      en: "Published a theme customization skill reaching 74 stars and 9 forks on GitHub, maintaining clear documentation and iterating directly on community feedback.",
    },
  },
  {
    id: "hcmute-hackathon",
    period: {
      vi: "2026",
      en: "2026",
    },
    title: {
      vi: "HCMUTE Hackathon 2026",
      en: "HCMUTE Hackathon 2026",
    },
    organization: "Team BitHawk",
    description: {
      vi: "Cùng đội BitHawk thiết kế và hoàn thiện sản phẩm web trong áp lực thời gian thực, chịu trách nhiệm luồng giao diện chính và tích hợp dữ liệu cuối cùng.",
      en: "Collaborated with Team BitHawk under tight hackathon constraints, owning core frontend architecture and end-to-end feature integration.",
    },
  },
  {
    id: "hcmute-k24",
    period: {
      vi: "2024 đến nay",
      en: "2024 to present",
    },
    title: {
      vi: "Cử nhân Công nghệ Thông tin (K24)",
      en: "B.S. in Information Technology (K24)",
    },
    organization: "HCMUTE",
    description: {
      vi: "Học tập tại Đại học Sư phạm Kỹ thuật TP.HCM, đi từ đam mê độ tinh xảo Frontend sang rèn luyện nền tảng Full-Stack để tự xây dựng và vận hành trọn vẹn ứng dụng web.",
      en: "Studying at Ho Chi Minh City University of Technology and Education, expanding from frontend interface craft into full-stack architecture and web operations.",
    },
  },
]);
