export interface BrandMarkProps {
  /** Rendered square pixel size (defaults to 28px for compact Header alignment). */
  size?: number;
  /** Play one-shot GPU mount animation + spring dot pop (CSS-only, reduced-motion safe). */
  animated?: boolean;
  className?: string;
}

/**
 * Pure inline SVG engineer monogram (`K`) combining CAD registration corners
 * with a Signal Vermilion status dot, synchronized 1:1 with `src/app/icon.svg`.
 * Adapts automatically between Light Studio and Dark Carbon-Slate via CSS variables.
 */
export function BrandMark({
  size = 28,
  animated = true,
  className = "",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-animate={animated ? "true" : "false"}
      className={`pf-brand shrink-0 ${className}`.trim()}
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="14"
        fill="var(--brand-tile-bg)"
        stroke="var(--brand-tile-stroke)"
        strokeWidth="2"
      />
      {/* Subtle CAD registration corners (top-left & bottom-right) */}
      <path
        d="M10 18V10H18"
        stroke="var(--brand-bracket-ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54 46V54H46"
        stroke="var(--brand-bracket-ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Monogram "K" synchronized 1:1 with src/app/icon.svg */}
      <path
        className="pf-brand-monogram"
        d="M20 18H26.5V30.5L38 18H46L33.5 31.2L46.5 46H38.2L28.8 35.1L26.5 37.5V46H20V18Z"
        fill="var(--brand-glyph-ink)"
      />
      {/* Signal Vermilion dot: springs in on mount, blinks max 2x on hover */}
      <circle
        className="pf-brand-signal"
        cx="51"
        cy="13"
        r="4"
        fill="var(--brand-signal)"
      />
    </svg>
  );
}
