import { useState } from "react";

interface CapsulePreset {
  id: string;
  label: string;
  bg: string;
  border: string;
  text: string;
  muted: string;
  pillBg: string;
  pillText: string;
  stageBg: string;
}

const PRESETS: CapsulePreset[] = [
  {
    id: "macos-light",
    label: "macos-light",
    bg: "#ffffff",
    border: "#d8dee9",
    text: "#1e2430",
    muted: "#7b8499",
    pillBg: "#3b82f6",
    pillText: "#ffffff",
    stageBg: "#eef2f8",
  },
  {
    id: "macos-dark",
    label: "macos-dark",
    bg: "#242730",
    border: "#383d4a",
    text: "#e5e9f2",
    muted: "#8891a4",
    pillBg: "#3b82f6",
    pillText: "#ffffff",
    stageBg: "#151821",
  },
  {
    id: "catppuccin-mocha",
    label: "catppuccin-mocha",
    bg: "#1e1e2e",
    border: "#45475a",
    text: "#cdd6f4",
    muted: "#9399b2",
    pillBg: "#89b4fa",
    pillText: "#11111b",
    stageBg: "#141421",
  },
  {
    id: "catppuccin-latte",
    label: "catppuccin-latte",
    bg: "#eff1f5",
    border: "#ccd0da",
    text: "#4c4f69",
    muted: "#7c7f93",
    pillBg: "#1e66f5",
    pillText: "#ffffff",
    stageBg: "#e4e8f0",
  },
  {
    id: "tokyo-night",
    label: "tokyo-night",
    bg: "#1a1b26",
    border: "#3b4261",
    text: "#c0caf5",
    muted: "#7aa2f7",
    pillBg: "#7aa2f7",
    pillText: "#15161e",
    stageBg: "#12131c",
  },
];

interface CapsuleShowcaseProps {
  sampleLabel: string;
  candidates: string[];
  cliLabel: string;
  promptHint: string;
}

export default function CapsuleShowcase({
  sampleLabel,
  candidates,
  cliLabel,
  promptHint,
}: CapsuleShowcaseProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [selectedCandidate, setSelectedCandidate] = useState(0);
  const preset = PRESETS[presetIdx];

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        backgroundColor: "var(--paper)",
        borderColor: "var(--line)",
      }}
    >
      {/* Preview stage */}
      <div
        className="flex flex-col items-center justify-center gap-4 px-5 py-10 transition-colors"
        style={{ backgroundColor: preset.stageBg }}
      >
        <span
          className="text-xs font-medium"
          style={{ color: preset.muted }}
        >
          {sampleLabel}
        </span>

        <div
          className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full border px-2 py-1.5 shadow-lg transition-colors"
          style={{
            backgroundColor: preset.bg,
            borderColor: preset.border,
          }}
        >
          {candidates.map((word, index) => {
            const active = index === selectedCandidate;
            return (
              <button
                key={word}
                type="button"
                onClick={() => setSelectedCandidate(index)}
                className="cursor-pointer rounded-full px-3 py-1 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? preset.pillBg : "transparent",
                  color: active ? preset.pillText : preset.text,
                }}
              >
                <span className="mr-1.5 text-xs tabular-nums opacity-75">
                  {index + 1}
                </span>
                {word}
              </button>
            );
          })}
          <span
            className="ml-1 border-l pl-2.5 pr-2 text-xs tabular-nums"
            style={{
              borderColor: preset.border,
              color: preset.muted,
            }}
          >
            &lt; 1/3 &gt;
          </span>
        </div>
      </div>

      {/* Theme preset selector */}
      <div
        className="border-t p-4"
        style={{
          borderColor: "var(--line)",
          backgroundColor: "var(--paper)",
        }}
      >
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span style={{ color: "var(--slate)" }}>{promptHint}</span>
          <span style={{ color: "var(--muted)" }}>{cliLabel}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((item, index) => {
            const active = index === presetIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPresetIdx(index)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors"
                style={{
                  backgroundColor: active
                    ? "var(--cobalt-soft)"
                    : "var(--surface)",
                  borderColor: active ? "var(--cobalt)" : "var(--line)",
                  color: active ? "var(--cobalt)" : "var(--ink)",
                }}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border"
                  style={{
                    backgroundColor: item.bg,
                    borderColor: item.pillBg,
                  }}
                />
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className="mt-3 overflow-x-auto rounded-md border px-3 py-2 font-mono text-xs"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            color: "var(--ink)",
          }}
        >
          <code>zeta-cli theme preset {preset.id}</code>
        </div>
      </div>
    </div>
  );
}
