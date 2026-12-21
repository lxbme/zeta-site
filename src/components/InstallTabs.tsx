import { useEffect, useRef, useState } from "react";
import { navigateTabs } from "./tabNavigation";
import { Check, Copy } from "lucide-react";
import type { InstallTab } from "../i18n/content";

interface InstallTabsProps {
  label: string;
  tabs: InstallTab[];
  copyLabel: string;
  copiedLabel: string;
  manualLabel: string;
}

export default function InstallTabs({
  label,
  tabs,
  copyLabel,
  copiedLabel,
  manualLabel,
}: InstallTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "tarball");
  const [feedback, setFeedback] = useState<"idle" | "copied" | "manual">("idle");
  const code = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const panelId = "install-panel";

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = (id: string) => {
    setActiveId(id);
    setFeedback("idle");
  };

  const handleCopy = async () => {
    const target = code.current;
    if (!target) return;
    try {
      await navigator.clipboard.writeText(activeTab.code);
      if (target !== code.current) return;
      setFeedback("copied");
    } catch {
      if (target !== code.current) return;
      window.getSelection()?.selectAllChildren(target);
      setFeedback("manual");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback("idle"), 2100);
  };

  return (
    <div className="soft-card overflow-hidden">
      <div
        className="grid grid-cols-2 gap-1 border-b border-[var(--line)] bg-[var(--window-chrome)] p-2 sm:flex sm:flex-wrap sm:p-3"
        role="tablist"
        aria-label={label}
        onKeyDown={navigateTabs}
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`install-${tab.id}`}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => select(tab.id)}
              className="cursor-pointer rounded-lg border border-transparent px-1 py-2 text-xs font-medium text-[var(--slate)] transition-colors last:odd:col-span-2 hover:text-[var(--ink)] aria-selected:border-[var(--line)] aria-selected:bg-[var(--surface-raised)] aria-selected:text-[var(--link)] aria-selected:shadow-sm sm:px-3 sm:text-[13px]"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className="p-4 sm:p-5"
        role="tabpanel"
        id={panelId}
        aria-labelledby={`install-${activeTab.id}`}
      >
        <p className="mb-3 text-sm" style={{ color: "var(--slate)" }}>
          {activeTab.summary}
        </p>

        <div className="flex items-start gap-3 rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] p-3 text-[#e6ecf8] sm:p-4">
          <pre className="my-auto min-w-0 flex-1 font-mono text-xs leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] sm:text-[13px]"><code key={activeTab.id} ref={code}>{activeTab.code}</code></pre>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 p-2 text-xs font-medium transition-colors hover:bg-white/10 sm:px-3"
          >
            {feedback === "copied" ? (
              <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="max-sm:sr-only" aria-live="polite">
              {feedback === "copied" ? copiedLabel : feedback === "manual" ? manualLabel : copyLabel}
            </span>
          </button>
        </div>
        {feedback === "manual" && <p className="mt-2 text-xs sm:hidden">{manualLabel}</p>}

        <p
          className="mt-3 text-xs leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          {activeTab.note.split("`").map((part, i) =>
            i % 2 ? <code key={i} className="text-[var(--slate)]">{part}</code> : part
          )}
        </p>
      </div>
    </div>
  );
}
