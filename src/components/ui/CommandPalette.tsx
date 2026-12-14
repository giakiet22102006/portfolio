"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileCode2,
  GitBranch,
  Languages,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { normalizeSearchText } from "@/lib/search";
import { useThemeMode } from "@/lib/theme";

type CommandAction =
  | { type: "route"; href: string }
  | { type: "external"; href: string }
  | { type: "copy-email" }
  | { type: "toggle-locale" }
  | { type: "toggle-theme" };

interface PaletteItem {
  id: string;
  group: "caseStudies" | "navigation" | "actions";
  label: string;
  subtitle?: string;
  keywords: string;
  icon: ReactNode;
  action: CommandAction;
}

const subscribeNoop = () => () => {};
const getServerIsMac = () => false;
const getClientIsMac = () =>
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

interface CommandPaletteDialogProps {
  onClose: () => void;
}

function CommandPaletteDialog({ onClose }: CommandPaletteDialogProps) {
  const router = useRouter();
  const { locale, setLocale, dict } = useLocale();
  const { theme, toggleTheme } = useThemeMode();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Body scroll lock + autofocus input on mount
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Auto-close shortly after showing clipboard confirmation
  useEffect(() => {
    if (!copiedFeedback) {
      return;
    }
    const timer = setTimeout(() => {
      onClose();
    }, 650);
    return () => clearTimeout(timer);
  }, [copiedFeedback, onClose]);

  const commands = useMemo<PaletteItem[]>(() => {
    const caseStudyItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "caseStudies",
      label: project.name,
      subtitle: project.category[locale],
      keywords: `${project.name} ${project.slug} ${project.stack.join(" ")} case study project`,
      icon: (
        <FileCode2
          className="h-4 w-4 shrink-0"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ),
      action: { type: "route", href: `/projects/${project.slug}` },
    }));

    const navItems: PaletteItem[] = [
      {
        id: "nav-work",
        group: "navigation",
        label: dict.nav.work,
        subtitle: "#work",
        keywords: "work projects du an case studies",
        icon: (
          <Compass
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "route", href: "/#work" },
      },
      {
        id: "nav-craft",
        group: "navigation",
        label: dict.nav.craft,
        subtitle: "#craft",
        keywords: "craft skills bento benchmark theme nang luc",
        icon: (
          <Compass
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "route", href: "/#craft" },
      },
      {
        id: "nav-journey",
        group: "navigation",
        label: dict.nav.journey,
        subtitle: "#journey",
        keywords: "journey milestones hcmute hackathon hanh trinh",
        icon: (
          <Compass
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "route", href: "/#journey" },
      },
      {
        id: "nav-contact",
        group: "navigation",
        label: dict.nav.contact,
        subtitle: "#contact",
        keywords: "contact email lien he",
        icon: (
          <Compass
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "route", href: "/#contact" },
      },
    ];

    const actionItems: PaletteItem[] = [
      {
        id: "action-copy-email",
        group: "actions",
        label: copiedFeedback
          ? dict.commandPalette.actionCopiedEmail
          : dict.commandPalette.actionCopyEmail,
        subtitle: profile.email,
        keywords: "copy email mail contact sao chep",
        icon: copiedFeedback ? (
          <Check
            className="h-4 w-4 shrink-0 text-accent"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        ) : (
          <Copy
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "copy-email" },
      },
      {
        id: "action-github",
        group: "actions",
        label: dict.commandPalette.actionOpenGithub,
        subtitle: profile.handle,
        keywords: "github repo source code giakiet22102006",
        icon: (
          <GitBranch
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "external", href: profile.links.github },
      },
      {
        id: "action-linkedin",
        group: "actions",
        label: dict.commandPalette.actionOpenLinkedin,
        subtitle: "in/giakietdev",
        keywords: "linkedin profile recruiter network mang xa hoi tuyen dung",
        icon: (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        ),
        action: { type: "external", href: profile.links.linkedin },
      },
      {
        id: "action-language",
        group: "actions",
        label: dict.commandPalette.actionSwitchLang,
        subtitle: locale === "vi" ? "VI -> EN" : "EN -> VI",
        keywords: "language locale vietnamese english song ngu ngon ngu vi en",
        icon: (
          <Languages
            className="h-4 w-4 shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        ),
        action: { type: "toggle-locale" },
      },
      {
        id: "action-theme",
        group: "actions",
        label:
          theme === "light"
            ? dict.commandPalette.actionToggleThemeToDark
            : dict.commandPalette.actionToggleThemeToLight,
        subtitle: theme === "light" ? "Light -> Dark" : "Dark -> Light",
        keywords: "theme dark light mode giao dien sang toi",
        icon:
          theme === "light" ? (
            <Moon
              className="h-4 w-4 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ) : (
            <Sun
              className="h-4 w-4 shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ),
        action: { type: "toggle-theme" },
      },
    ];

    return [...caseStudyItems, ...navItems, ...actionItems];
  }, [copiedFeedback, dict, locale, theme]);

  const filteredCommands = useMemo(() => {
    const normalized = normalizeSearchText(query);
    if (!normalized) {
      return commands;
    }
    return commands.filter((item) => {
      const haystack = normalizeSearchText(
        `${item.label} ${item.subtitle ?? ""} ${item.keywords}`
      );
      return haystack.includes(normalized);
    });
  }, [commands, query]);

  const safeActiveIndex =
    filteredCommands.length === 0
      ? -1
      : Math.min(activeIndex, filteredCommands.length - 1);

  useEffect(() => {
    if (safeActiveIndex < 0) {
      return;
    }
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex]);

  const runAction = async (action: CommandAction) => {
    switch (action.type) {
      case "route":
        onClose();
        router.push(action.href);
        break;
      case "external":
        onClose();
        window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "copy-email":
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(profile.email);
          } else {
            const area = document.createElement("textarea");
            area.value = profile.email;
            area.style.position = "fixed";
            area.style.opacity = "0";
            document.body.appendChild(area);
            area.select();
            document.execCommand("copy");
            document.body.removeChild(area);
          }
          setCopiedFeedback(true);
        } catch {
          window.location.assign(`mailto:${profile.email}`);
          onClose();
        }
        break;
      case "toggle-locale":
        setLocale(locale === "vi" ? "en" : "vi");
        onClose();
        break;
      case "toggle-theme":
        toggleTheme();
        onClose();
        break;
    }
  };

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
      return;
    }

    if (event.key === "Enter" && safeActiveIndex >= 0) {
      event.preventDefault();
      const selected = filteredCommands[safeActiveIndex];
      if (selected) {
        void runAction(selected.action);
      }
      return;
    }

    // Focus trap inside dialog
    if (event.key === "Tab" && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) {
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  };

  const groups: Array<{
    key: PaletteItem["group"];
    title: string;
    items: Array<{ item: PaletteItem; flatIndex: number }>;
  }> = [
    { key: "caseStudies", title: dict.commandPalette.groupCaseStudies, items: [] },
    { key: "navigation", title: dict.commandPalette.groupNavigation, items: [] },
    { key: "actions", title: dict.commandPalette.groupActions, items: [] },
  ];

  filteredCommands.forEach((item, flatIndex) => {
    const bucket = groups.find((g) => g.key === item.group);
    bucket?.items.push({ item, flatIndex });
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/45 px-4 pt-[12vh] backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={dict.commandPalette.triggerLabel}
        onKeyDown={handleDialogKeyDown}
        className="w-full max-w-[560px] overflow-hidden rounded-[12px] border border-hairline-strong bg-elevated text-ink shadow-2xl"
      >
        {/* Search input bar */}
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-ink-muted"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={true}
            aria-controls="command-palette-listbox"
            aria-activedescendant={
              safeActiveIndex >= 0
                ? `cmd-option-${filteredCommands[safeActiveIndex]?.id}`
                : undefined
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={dict.commandPalette.placeholder}
            className="w-full bg-transparent text-body-scale text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.commandPalette.hintClose}
            className="interactive-link inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[5px] border border-hairline bg-surface/70 text-ink-muted hover:border-hairline-strong hover:text-ink"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Command list */}
        <div
          id="command-palette-listbox"
          role="listbox"
          className="max-h-[56vh] overflow-y-auto p-2"
        >
          {filteredCommands.length === 0 ? (
            <p className="px-3 py-8 text-center text-meta-scale text-ink-muted">
              {dict.commandPalette.emptyState}
            </p>
          ) : (
            groups
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <div key={group.key} className="pb-2 last:pb-0">
                  <p className="px-3 py-1.5 text-[13px] font-medium text-ink-muted">
                    {group.title}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map(({ item, flatIndex }) => {
                      const isActive = flatIndex === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          ref={(node) => {
                            itemRefs.current[flatIndex] = node;
                          }}
                          id={`cmd-option-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={() => void runAction(item.action)}
                          className={`interactive-link flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left ${
                            isActive
                              ? "bg-surface text-ink"
                              : "text-ink-secondary hover:bg-surface/70 hover:text-ink"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={
                                isActive ? "text-accent" : "text-ink-muted"
                              }
                            >
                              {item.icon}
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-meta-scale font-medium text-ink">
                                {item.label}
                              </span>
                              {item.subtitle ? (
                                <span className="block truncate text-[13px] text-ink-muted">
                                  {item.subtitle}
                                </span>
                              ) : null}
                            </span>
                          </span>

                          <ArrowUpRight
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive
                                ? "text-accent opacity-100"
                                : "text-ink-muted opacity-0"
                            }`}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
          )}
        </div>

        {/* Keyboard legend + live status region */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-surface/60 px-4 py-2.5 text-[13px] text-ink-muted">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded-md border border-hairline bg-elevated px-1.5 py-0.5 font-sans text-[12px] font-medium text-ink">
                ↑↓
              </kbd>
              <span>{dict.commandPalette.hintNavigate}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded-md border border-hairline bg-elevated px-1.5 py-0.5 font-sans text-[12px] font-medium text-ink">
                Enter
              </kbd>
              <span>{dict.commandPalette.hintSelect}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded-md border border-hairline bg-elevated px-1.5 py-0.5 font-sans text-[12px] font-medium text-ink">
                Esc
              </kbd>
              <span>{dict.commandPalette.hintClose}</span>
            </span>
          </div>

          <span aria-live="polite" className="text-[13px] font-medium text-accent">
            {copiedFeedback ? dict.commandPalette.actionCopiedEmail : ""}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette() {
  const { dict } = useLocale();
  const isMac = useSyncExternalStore(
    subscribeNoop,
    getClientIsMac,
    getServerIsMac
  );

  const [open, setOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closePalette = useCallback(() => {
    setOpen(false);
    const prev = previousFocusRef.current;
    if (prev && typeof prev.focus === "function") {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const openPalette = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          openPalette();
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [open, openPalette, closePalette]);

  const shortcutText = isMac ? "⌘K" : "Ctrl K";

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-label={`${dict.commandPalette.triggerLabel} (${shortcutText})`}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={`${dict.commandPalette.triggerLabel} (${shortcutText})`}
        className="interactive-link inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-2.5 text-ink-secondary hover:border-hairline-strong hover:bg-elevated hover:text-ink"
      >
        <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        <kbd className="hidden font-sans text-[13px] font-medium text-ink-muted sm:inline">
          {shortcutText}
        </kbd>
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(<CommandPaletteDialog onClose={closePalette} />, document.body)
        : null}
    </>
  );
}
