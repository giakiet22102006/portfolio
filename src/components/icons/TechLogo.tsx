export interface TechLogoProps {
  name: string;
  className?: string;
}

/**
 * Hand-tuned 20x20 geometric SVG marks for Kiệt's production stack.
 * Inline vector icons keep marquee pills razor-sharp at 16px with zero network requests.
 */
export function TechLogo({ name, className = "" }: TechLogoProps) {
  const key = name.trim().toLowerCase();
  const baseClass = `h-4 w-4 shrink-0 ${className}`.trim();

  // Next.js
  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <circle cx="10" cy="10" r="8.4" fill="#18181B" stroke="rgba(255,255,255,0.16)" strokeWidth="0.8" />
        <path
          d="M6.8 14.2V6.4L14.3 15.7"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M13.2 6.4V10.8" stroke="#FFFFFF" strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    );
  }

  // React
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <circle cx="10" cy="10" r="1.8" fill="#0284C7" />
        <ellipse cx="10" cy="10" rx="7.8" ry="3.1" stroke="#0EA5E9" strokeWidth="1.35" />
        <ellipse
          cx="10"
          cy="10"
          rx="7.8"
          ry="3.1"
          transform="rotate(60 10 10)"
          stroke="#0EA5E9"
          strokeWidth="1.35"
        />
        <ellipse
          cx="10"
          cy="10"
          rx="7.8"
          ry="3.1"
          transform="rotate(120 10 10)"
          stroke="#0EA5E9"
          strokeWidth="1.35"
        />
      </svg>
    );
  }

  // TypeScript
  if (key === "ts" || key.includes("typescript")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <rect x="1.5" y="1.5" width="17" height="17" rx="4" fill="#3178C6" />
        <path
          d="M5.2 9.2H10.2M7.7 9.2V15.2"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M15 10.3C14.4 9.6 13.4 9.3 12.5 9.6C11.7 9.9 11.4 10.7 11.9 11.3C12.4 11.9 14.3 12 14.8 12.8C15.3 13.6 14.8 14.9 13.5 15.1C12.5 15.3 11.6 14.9 11.1 14.2"
          stroke="#FFFFFF"
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes("tailwind")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <path
          d="M6.2 8.8C6.9 6.2 8.6 5.2 10.8 5.6C12.2 5.9 13 6.8 13.9 7.6C14.7 8.4 15.6 8.7 17.2 8.2C16.5 10.8 14.8 11.8 12.6 11.4C11.2 11.1 10.4 10.2 9.5 9.4C8.7 8.6 7.8 8.3 6.2 8.8Z"
          fill="#38BDF8"
        />
        <path
          d="M2.8 13.4C3.5 10.8 5.2 9.8 7.4 10.2C8.8 10.5 9.6 11.4 10.5 12.2C11.3 13 12.2 13.3 13.8 12.8C13.1 15.4 11.4 16.4 9.2 16C7.8 15.7 7 14.8 6.1 14C5.3 13.2 4.4 12.9 2.8 13.4Z"
          fill="#0284C7"
        />
      </svg>
    );
  }

  // Node.js
  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <polygon points="10,1.8 17,5.8 17,14.2 10,18.2 3,14.2 3,5.8" fill="#16A34A" />
        <polygon points="10,5.2 14,7.5 14,12.5 10,14.8 6,12.5 6,7.5" fill="#DCFCE7" />
        <circle cx="10" cy="10" r="1.8" fill="#15803D" />
      </svg>
    );
  }

  // PostgreSQL
  if (key.includes("postgres")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <ellipse cx="10" cy="5.5" rx="6.2" ry="2.6" fill="#BAE6FD" stroke="#2563EB" strokeWidth="1.45" />
        <path
          d="M3.8 5.5V14.3C3.8 15.7 6.6 16.9 10 16.9C13.4 16.9 16.2 15.7 16.2 14.3V5.5"
          fill="#E0F2FE"
          fillOpacity="0.65"
          stroke="#2563EB"
          strokeWidth="1.45"
        />
        <path
          d="M3.8 10C3.8 11.4 6.6 12.6 10 12.6C13.4 12.6 16.2 11.4 16.2 10"
          stroke="#2563EB"
          strokeWidth="1.35"
        />
      </svg>
    );
  }

  // MongoDB
  if (key.includes("mongo")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <path
          d="M10 2.2C12.8 5.4 14.5 8.1 14.5 11.1C14.5 13.9 12.5 16.2 10 17.5C7.5 16.2 5.5 13.9 5.5 11.1C5.5 8.1 7.2 5.4 10 2.2Z"
          fill="#10B981"
        />
        <path d="M10 5.5V17.5" stroke="#064E3B" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // Prisma
  if (key.includes("prisma")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <path
          d="M10.4 2.4L16.4 14.4L8.6 17.4L4.1 13.2L10.4 2.4Z"
          fill="#0F766E"
          stroke="#14B8A6"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M10.4 2.8L8.6 17.2" stroke="#CCFBF1" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  // Docker
  if (key.includes("docker")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <rect x="4.5" y="7.5" width="2.4" height="2.2" rx="0.4" fill="#0284C7" />
        <rect x="7.4" y="7.5" width="2.4" height="2.2" rx="0.4" fill="#0284C7" />
        <rect x="10.3" y="7.5" width="2.4" height="2.2" rx="0.4" fill="#0284C7" />
        <rect x="7.4" y="4.8" width="2.4" height="2.2" rx="0.4" fill="#38BDF8" />
        <rect x="10.3" y="4.8" width="2.4" height="2.2" rx="0.4" fill="#38BDF8" />
        <path
          d="M2.5 11.2H15.2C16.2 11.2 17 10.6 17.6 9.8C18.1 10.8 17.8 12.3 16.7 13.1C15.5 15.2 12.8 16.5 9.2 16.5C5.2 16.5 2.5 14.3 2.5 11.2Z"
          fill="#0EA5E9"
        />
        <circle cx="13.5" cy="13.2" r="0.8" fill="#FFFFFF" />
      </svg>
    );
  }

  // Vitest
  if (key.includes("vitest")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <path
          d="M3.2 4.6L10 17.2L16.8 4.6L10 7.2L3.2 4.6Z"
          fill="#84CC16"
          stroke="#4D7C0F"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M11.3 3.2L8.6 9.2H11.4L9.7 14"
          stroke="#FACC15"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Playwright
  if (key.includes("playwright")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <path
          d="M2.4 5.8C2.4 4.7 3.3 3.8 4.4 3.8H9.2C10.3 3.8 11.2 4.7 11.2 5.8V9.8C11.2 12.4 9.1 14.4 6.8 14.4C4.5 14.4 2.4 12.4 2.4 9.8V5.8Z"
          fill="#EF4444"
        />
        <path
          d="M8.8 7.2C8.8 6.1 9.7 5.2 10.8 5.2H15.6C16.7 5.2 17.6 6.1 17.6 7.2V11.4C17.6 14 15.5 16.2 13.2 16.2C10.9 16.2 8.8 14 8.8 11.4V7.2Z"
          fill="#10B981"
        />
        <circle cx="11.5" cy="9.6" r="0.9" fill="#FFFFFF" />
        <circle cx="14.9" cy="9.6" r="0.9" fill="#FFFFFF" />
        <path d="M11.6 12.4C12.3 13.2 14.1 13.2 14.8 12.4" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  // GitHub Actions
  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
        <circle cx="10" cy="10" r="8" fill="#0369A1" />
        <path d="M8.3 6.8L13.5 10L8.3 13.2V6.8Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Geometric fallback diamond
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" className={baseClass}>
      <rect
        x="10"
        y="3"
        width="9.9"
        height="9.9"
        rx="2.2"
        transform="rotate(45 10 3)"
        fill="var(--accent-sky-soft)"
        stroke="var(--accent-sky)"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="10" r="1.8" fill="var(--accent-sky)" />
    </svg>
  );
}
