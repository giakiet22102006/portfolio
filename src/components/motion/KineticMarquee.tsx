"use client";

import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export interface MarqueePauseButtonProps {
  paused: boolean;
  onToggle: () => void;
  pauseLabel: string;
  resumeLabel: string;
  className?: string;
}

/**
 * WCAG 2.2.2 (Pause, Stop, Hide) control for auto-scrolling content (> 5s).
 * Because the visible label itself toggles between Pause and Resume, we
 * deliberately omit `aria-pressed` so assistive tech never announces
 * contradictory states like "Pause, pressed".
 */
export function MarqueePauseButton({
  paused,
  onToggle,
  pauseLabel,
  resumeLabel,
  className = "",
}: MarqueePauseButtonProps) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`spring-control inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3 py-1 text-[12.5px] font-medium text-ink-secondary shadow-2xs hover:border-hairline-strong hover:text-ink motion-reduce:hidden ${className}`.trim()}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{paused ? resumeLabel : pauseLabel}</span>
    </button>
  );
}

export interface KineticMarqueeProps {
  label: string;
  items: ReactNode[];
  reverse?: boolean;
  durationSeconds?: number;
  paused?: boolean;
  className?: string;
  listClassName?: string;
}

/**
 * Strips keyboard tab stops from the duplicated visual track so Tab and screen
 * readers visit every item once while pointer hover still pauses seamlessly.
 */
function stripCloneTabFocus(node: ReactNode): ReactNode {
  if (!isValidElement<Record<string, unknown>>(node)) {
    return node;
  }

  const props = node.props;
  const isInteractive =
    node.type === "a" ||
    node.type === "button" ||
    node.type === "input" ||
    node.type === "select" ||
    node.type === "textarea" ||
    "href" in props ||
    "onClick" in props ||
    typeof props.tabIndex === "number";

  const nextChildren =
    props.children !== undefined
      ? Children.map(props.children as ReactNode, stripCloneTabFocus)
      : undefined;

  if (!isInteractive && nextChildren === undefined) {
    return node;
  }

  const patch: Record<string, unknown> = {};
  if (isInteractive) {
    patch.tabIndex = -1;
  }
  if (nextChildren !== undefined) {
    patch.children = nextChildren;
  }

  return cloneElement(node, patch);
}

/**
 * Seamless GPU-composited horizontal marquee: translates a doubled track by
 * translate3d(-50%, 0, 0). Pauses on :hover, :focus-within, and controlled
 * `paused`, and collapses to a static wrapped list under reduced motion.
 */
export function KineticMarquee({
  label,
  items,
  reverse = false,
  durationSeconds = 38,
  paused = false,
  className = "",
  listClassName = "",
}: KineticMarqueeProps) {
  const listClasses = `m-0 flex shrink-0 list-none items-center gap-2.5 px-0 py-1 pr-2.5 ${listClassName}`.trim();
  const marqueeStyle = {
    "--pf-marquee-duration": `${durationSeconds}s`,
  } as CSSProperties;

  return (
    <div
      role="region"
      aria-label={label}
      className={`pf-marquee ${className}`.trim()}
      data-reverse={reverse ? "true" : "false"}
      data-paused={paused ? "true" : "false"}
      style={marqueeStyle}
    >
      <div className="pf-marquee-track">
        <ul className={listClasses}>
          {items.map((item, index) => (
            <li key={index} className="shrink-0">
              {item}
            </li>
          ))}
        </ul>
        <ul className={`${listClasses} pf-marquee-clone`} aria-hidden="true">
          {items.map((item, index) => (
            <li key={index} className="shrink-0">
              {stripCloneTabFocus(item)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
