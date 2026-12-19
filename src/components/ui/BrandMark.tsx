export interface BrandMarkProps {
  /** Rendered square pixel size (defaults to 28px for compact Header alignment). */
  size?: number;
  /** Play one-shot SVG stroke draw + spring pop on mount (CSS-only, reduced-motion safe). */
  animated?: boolean;
  className?: string;
}

/**
 * Pure inline SVG engineer signature mark combining CAD corner registration
 * brackets with a `>_` prompt chevron and Signal Vermilion status node.
 * Adapts automatically between Light Studio and Dark Carbon-Slate via CSS variables.
 */
export function BrandMark({
  size = 28,
  animated = true,
  className = "",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      data-animate={animated ? "true" : "false"}
      className={`pf-brand shrink-0 ${className}`.trim()}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8"
        fill="var(--brand-tile-bg)"
        stroke="var(--brand-tile-stroke)"
      />
      {/* Subtle CAD registration corners (top-left & bottom-right) */}
      <path
        d="M4.5 9V5.5H8"
        fill="none"
        stroke="var(--brand-bracket-ink)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 23V26.5H24"
        fill="none"
        stroke="var(--brand-bracket-ink)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Prompt chevron ">" drawn via stroke-dashoffset once on mount */}
      <path
        className="pf-brand-chevron"
        d="M9.5 11.2 14.8 16l-5.3 4.8"
        fill="none"
        stroke="var(--brand-glyph-ink)"
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Underscore cursor "_" */}
      <rect
        x="16.4"
        y="19.6"
        width="6.8"
        height="2.4"
        rx="1.2"
        fill="var(--brand-signal)"
      />
      {/* Signal Vermilion dot: springs in on mount, blinks max 2x on hover */}
      <circle
        className="pf-brand-signal"
        cx="22.8"
        cy="10.2"
        r="2.35"
        fill="var(--brand-signal)"
      />
    </svg>
  );
}
