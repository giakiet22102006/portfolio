"use client";

import { useState } from "react";
import { Database } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

type QueryMode = "ixscan" | "collscan";

export function QueryBenchmarkWidget() {
  const { dict } = useLocale();
  const [mode, setMode] = useState<QueryMode>("ixscan");
  const copy = dict.craft.benchmark;

  const isIndexed = mode === "ixscan";
  const scaleX = isIndexed ? 0.06 : 0.94;

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="flex items-center gap-2 text-body-scale font-semibold text-ink">
              <Database
                className="h-4 w-4 shrink-0 text-accent-emerald"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>{copy.title}</span>
            </h3>
            <p className="text-[13px] text-ink-muted">{copy.subtitle}</p>
          </div>
        </div>

        {/* Connected segmented switch (COLLSCAN vs Compound IXSCAN) */}
        <div
          role="group"
          aria-label={copy.title}
          className="inline-grid w-full grid-cols-2 rounded-lg border border-hairline bg-surface p-1"
        >
          <button
            type="button"
            aria-pressed={mode === "collscan"}
            onClick={() => setMode("collscan")}
            className={`spring-control whitespace-nowrap rounded-md px-2 py-1.5 text-[12px] font-medium sm:px-3 sm:text-[13px] ${
              mode === "collscan"
                ? "bg-elevated text-accent shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {copy.collscanLabel}
          </button>
          <button
            type="button"
            aria-pressed={mode === "ixscan"}
            onClick={() => setMode("ixscan")}
            className={`spring-control whitespace-nowrap rounded-md px-2 py-1.5 text-[12px] font-medium sm:px-3 sm:text-[13px] ${
              mode === "ixscan"
                ? "bg-elevated text-accent-emerald shadow-xs"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {copy.ixscanLabel}
          </button>
        </div>
      </div>

      {/* GPU-composited scaleX latency bar + structured query plan readout */}
      <div className="space-y-4 rounded-xl border border-hairline bg-surface/75 p-4">
        <div className="space-y-2">
          <div className="flex min-h-[22px] items-baseline justify-between gap-2 text-meta-scale">
            <span className="shrink-0 text-ink-muted">{copy.latencyLabel}</span>
            <span
              className={`whitespace-nowrap text-right font-semibold tabular-nums-strict ${
                isIndexed ? "text-accent-emerald" : "text-accent"
              }`}
            >
              {isIndexed ? copy.ixscanLatency : copy.collscanLatency}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="h-2.5 w-full overflow-hidden rounded-[4px] border border-hairline bg-canvas"
          >
            <div
              className={`latency-bar-fill h-full w-full rounded-[3px] ${
                isIndexed ? "bg-accent-emerald" : "bg-accent"
              }`}
              style={{ transform: `scaleX(${scaleX})` }}
            />
          </div>
        </div>

        <dl className="space-y-2 border-t border-hairline pt-3 text-meta-scale">
          <div className="flex min-h-[42px] flex-col gap-0.5 xl:min-h-[22px] xl:flex-row xl:items-baseline xl:justify-between xl:gap-2">
            <dt className="shrink-0 text-ink-muted">{copy.stageLabel}</dt>
            <dd className="whitespace-nowrap text-[13px] font-medium text-ink xl:text-right">
              {isIndexed ? copy.ixscanStage : copy.collscanStage}
            </dd>
          </div>
          <div className="flex min-h-[22px] items-baseline justify-between gap-2">
            <dt className="shrink-0 text-ink-muted">{copy.docsLabel}</dt>
            <dd className="whitespace-nowrap text-right text-[13px] font-medium text-ink tabular-nums-strict">
              {isIndexed ? copy.ixscanDocs : copy.collscanDocs}
            </dd>
          </div>
        </dl>
      </div>

      <p className="text-meta-scale text-ink-muted">{copy.caption}</p>
    </div>
  );
}
