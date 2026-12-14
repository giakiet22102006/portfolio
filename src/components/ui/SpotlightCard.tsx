"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Architectural Bento container with a 1px mouse-tracked spotlight border.
 * Updates CSS custom properties directly on the DOM ref to keep pointer tracking
 * at 0 React re-renders per frame; automatically disabled under reduced-motion.
 */
export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    const element = cardRef.current;
    if (!element) {
      return;
    }
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const element = cardRef.current;
    if (!element) {
      return;
    }
    element.style.setProperty("--mouse-x", "-999px");
    element.style.setProperty("--mouse-y", "-999px");
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`bento-card p-6 sm:p-7 ${className}`}
    >
      <div className="relative z-[1] flex h-full flex-col">{children}</div>
    </div>
  );
}
