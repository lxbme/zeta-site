import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { InstallTab } from "../i18n/content";

interface InstallTabsProps {
  tabs: InstallTab[];
  copyLabel: string;
  copiedLabel: string;
}

export default function InstallTabs({
  tabs,
  copyLabel,
  copiedLabel,
}: InstallTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "tarball");
  const [copied, setCopied] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        backgroundColor: "var(--paper)",
        borderColor: "var(--line)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        style={{
          backgroundColor: "var(--window-chrome)",
          borderColor: "var(--line)",
        }}
      >
        <div className="flex flex-wrap gap-1" role="tablist">
          {tabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveId(tab.id);
                  setCopied(false);
                }}
                className="cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--paper)" : "transparent",
                  color: active ? "var(--ink)" : "var(--slate)",
                  border: active
                    ? "1px solid var(--line)"
                    : "1px solid transparent",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
          style={{
            backgroundColor: copied ? "var(--emerald-soft)" : "var(--paper)",
            borderColor: copied ? "var(--emerald)" : "var(--line-strong)",
            color: copied ? "var(--emerald)" : "var(--ink)",
          }}
        >
          {copied ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <p className="mb-3 text-sm" style={{ color: "var(--slate)" }}>
          {activeTab.summary}
        </p>

        <pre
          className="overflow-x-auto rounded-lg border p-4 font-mono text-[13px] leading-relaxed"
          style={{
            backgroundColor: "var(--band-dark-bg)",
            borderColor: "var(--band-dark-line)",
            color: "#e6ecf8",
          }}
        >
          <code>{activeTab.code}</code>
        </pre>

        <p
          className="mt-3 text-xs leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          {activeTab.note}
        </p>
      </div>
    </div>
  );
}
