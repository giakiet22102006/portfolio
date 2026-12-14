"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";

type PresetId = "cosmic" | "midnight" | "editorial";

interface ThemePreset {
  id: PresetId;
  background: string;
  panel: string;
  border: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  swatch: string;
}

const THEME_PRESETS: Record<PresetId, ThemePreset> = {
  cosmic: {
    id: "cosmic",
    background: "linear-gradient(135deg, #101b2e 0%, #1c3152 60%, #263649 100%)",
    panel: "rgba(14, 23, 38, 0.86)",
    border: "rgba(229, 169, 59, 0.36)",
    ink: "#f3f5f8",
    muted: "#b0bdd1",
    accent: "#e5a93b",
    accentInk: "#101b2e",
    swatch: "#e5a93b",
  },
  midnight: {
    id: "midnight",
    background: "linear-gradient(135deg, #0e1118 0%, #171e2d 100%)",
    panel: "rgba(22, 27, 38, 0.9)",
    border: "rgba(148, 163, 184, 0.3)",
    ink: "#eef2f7",
    muted: "#a0acc0",
    accent: "#60a5fa",
    accentInk: "#0e1118",
    swatch: "#60a5fa",
  },
  editorial: {
    id: "editorial",
    background: "linear-gradient(135deg, #f5f3ef 0%, #ebe8e1 100%)",
    panel: "rgba(255, 255, 255, 0.94)",
    border: "rgba(20, 20, 19, 0.16)",
    ink: "#141413",
    muted: "#55524c",
    accent: "#b8350e",
    accentInk: "#ffffff",
    swatch: "#b8350e",
  },
};

export function ThemeSwatchWidget() {
  const { dict } = useLocale();
  const [activePreset, setActivePreset] = useState<PresetId>("cosmic");
  const copy = dict.craft.themePreview;
  const preset = THEME_PRESETS[activePreset];

  const options: { id: PresetId; label: string }[] = [
    { id: "midnight", label: copy.presetMidnight },
    { id: "cosmic", label: copy.presetCosmic },
    { id: "editorial", label: copy.presetEditorial },
  ];

  const activeLabel =
    options.find((option) => option.id === activePreset)?.label ?? copy.presetCosmic;

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="space-y-1">
          <h3 className="flex items-center gap-2 text-body-scale font-semibold text-ink">
            <Palette
              className="h-4 w-4 shrink-0 text-accent"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{copy.title}</span>
          </h3>
          <p className="text-meta-scale text-ink-muted">{copy.subtitle}</p>
        </div>

        {/* Scoped preset swatches */}
        <div
          role="group"
          aria-label={copy.title}
          className="flex flex-wrap gap-2"
        >
          {options.map((option) => {
            const swatch = THEME_PRESETS[option.id].swatch;
            const isSelected = activePreset === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActivePreset(option.id)}
                className={`interactive-link inline-flex items-center gap-2 rounded-[6px] border px-2.5 py-1.5 text-[13px] font-medium ${
                  isSelected
                    ? "border-hairline-strong bg-surface text-ink"
                    : "border-hairline bg-canvas/60 text-ink-muted hover:border-hairline-strong hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: swatch }}
                />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Isolated mini theme canvas (scoped inline styles never mutate global theme) */}
      <div
        className="overflow-hidden rounded-[8px] border p-3.5 transition-[border-color,color] duration-200"
        style={{
          background: preset.background,
          borderColor: preset.border,
          color: preset.ink,
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              className="h-2 w-2 rounded-full opacity-75"
              style={{ backgroundColor: preset.muted }}
            />
            <span
              className="h-2 w-2 rounded-full opacity-55"
              style={{ backgroundColor: preset.muted }}
            />
            <span
              className="h-2 w-2 rounded-full opacity-40"
              style={{ backgroundColor: preset.muted }}
            />
          </div>
          <span
            className="font-mono text-[13px]"
            style={{ color: preset.muted }}
          >
            {copy.badge}
          </span>
        </div>

        <div
          className="space-y-2.5 rounded-[6px] border p-3 transition-[background-color,border-color] duration-200"
          style={{
            backgroundColor: preset.panel,
            borderColor: preset.border,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[13px] font-medium">
              {activeLabel}
            </span>
            <span
              className="rounded-[4px] px-2 py-0.5 font-mono text-[13px] font-medium"
              style={{
                backgroundColor: preset.accent,
                color: preset.accentInk,
              }}
            >
              CDP Live
            </span>
          </div>
          <p
            className="overflow-x-auto whitespace-nowrap font-mono text-[12px] leading-snug sm:text-[13px]"
            style={{ color: preset.muted }}
          >
            canvas.syncPrebakedGlass(&quot;{activePreset}&quot;)
          </p>
        </div>
      </div>

      <p className="text-meta-scale text-ink-muted">{copy.statusLine}</p>
    </div>
  );
}
