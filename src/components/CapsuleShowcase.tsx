import { useEffect, useState } from "react";
import { navigateTabs } from "./tabNavigation";
import { Check, Copy } from "lucide-react";
import ZetaCapsule, {
  CAPSULE_THEME_ORDER,
  ZETA_CAPSULE_THEMES,
  type CapsuleThemeId,
} from "./ZetaCapsule";

type StateMode = "candidates" | "stream" | "semantic" | "privacy";

const streamChoices = ["上传到 Github", "上传到 GitHub"];

interface CapsuleShowcaseProps {
  locale: "en" | "zh";
}

export default function CapsuleShowcase({ locale }: CapsuleShowcaseProps) {
  const isZh = locale === "zh";
  const [themeId, setThemeId] = useState<CapsuleThemeId>("macos-light");
  const [userPickedTheme, setUserPickedTheme] = useState(false);
  const [stateMode, setStateMode] = useState<StateMode>("candidates");
  const [streamIndex, setStreamIndex] = useState(0);
  const [streamStep, setStreamStep] = useState<"hint" | "choices" | "raw">("hint");
  const [selectedCand, setSelectedCand] = useState(0);
  const [semanticAccepted, setSemanticAccepted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync default capsule preset with page light/dark mode until user explicitly picks one
  useEffect(() => {
    const sync = () => {
      if (userPickedTheme) return;
      const dark = document.documentElement.classList.contains("dark");
      setThemeId(dark ? "macos-dark" : "macos-light");
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, [userPickedTheme]);

  const theme = ZETA_CAPSULE_THEMES[themeId];
  const cliCommand = `zeta-cli theme preset ${themeId}`;

  const stateTabs: { id: StateMode; label: string }[] = isZh
    ? [
        { id: "candidates", label: "同音候选条" },
        { id: "stream", label: "替换后轻提示" },
        { id: "semantic", label: "L3 语义建议" },
        { id: "privacy", label: "密码框隐私直通" },
      ]
    : [
        { id: "candidates", label: "Candidates" },
        { id: "stream", label: "Stream hint" },
        { id: "semantic", label: "L3 semantic" },
        { id: "privacy", label: "Privacy bypass" },
      ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="soft-card overflow-hidden"
    >
      {/* Top toolbar: state tabs left, geometry spec right */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
        style={{
          borderColor: "var(--line)",
          backgroundColor: "var(--paper)",
        }}
      >
        <div
          className="grid w-full grid-cols-2 items-center gap-1 rounded-lg p-1 sm:inline-flex sm:w-auto sm:flex-wrap"
          style={{ backgroundColor: "var(--surface)" }}
          role="tablist"
          aria-label={isZh ? "胶囊状态" : "Capsule state"}
          onKeyDown={navigateTabs}
        >
          {stateTabs.map((tab) => {
            const active = tab.id === stateMode;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`capsule-${tab.id}`}
                aria-controls="capsule-preview"
                tabIndex={active ? 0 : -1}
                aria-selected={active}
                onClick={() => {
                  setStateMode(tab.id);
                  setStreamStep("hint");
                  setSemanticAccepted(false);
                }}
                className="cursor-pointer rounded-md px-1 py-2 sm:px-3 text-xs font-medium whitespace-nowrap transition-colors"
                style={{
                  backgroundColor: active ? "var(--paper)" : "transparent",
                  color: active ? "var(--link)" : "var(--slate)",
                  boxShadow: active
                    ? "0 1px 2px rgba(15,23,42,0.08)"
                    : "none",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span
          className="font-mono text-xs tabular-nums"
          style={{ color: "var(--muted)" }}
        >
          {isZh
            ? `圆角 ${theme.borderRadius}px · 内嵌 ${theme.paddingY}px · Cairo/Pango 2x`
            : `Radius ${theme.borderRadius}px · Inset ${theme.paddingY}px · Cairo/Pango 2x`}
        </span>
      </div>

      {/* Wallpaper-lit real Wayland floating stage */}
      <div
        id="capsule-preview"
        role="tabpanel"
        aria-labelledby={`capsule-${stateMode}`}
        className="relative flex min-h-[240px] flex-col items-center justify-center px-6 py-14 transition-all duration-300 sm:min-h-[268px]"
        style={{ background: theme.backdropGradient }}
      >
        <div
          className="mb-4 flex items-center gap-1.5 font-mono text-xs"
          style={{
            color: theme.isLight
              ? "rgba(20, 25, 37, 0.68)"
              : "rgba(238, 242, 248, 0.68)",
          }}
        >
          {stateMode === "candidates" && (
            <>
              <span>huanying</span>
              <span
                className="inline-block h-3.5 w-[1.5px]"
                style={{ backgroundColor: theme.accentColor }}
              />
            </>
          )}
          {stateMode === "stream" && (
            <span>// shangchuandaoGithub {streamStep !== "raw" && "␣"}</span>
          )}
          {stateMode === "semantic" && (
            <span>
              {semanticAccepted
                ? "这是一套真正无感方案"
                : "这是一套真正无赶方案"}
            </span>
          )}
          {stateMode === "privacy" && <span>sudo password: ••••••••</span>}
        </div>

        <div className="max-w-full">
          {stateMode === "candidates" && (
            <ZetaCapsule
              variant="candidates"
              themeId={themeId}
              candidates={["欢迎你下载体验", "欢迎你", "欢迎", "幻影", "寰映"]}
              selectedIndex={selectedCand}
              onSelect={setSelectedCand}
            />
          )}

          {stateMode === "stream" && streamStep === "hint" && (
            <ZetaCapsule
              variant="stream"
              themeId={themeId}
              committedText={streamChoices[streamIndex]}
              altCandidate={streamChoices[1 - streamIndex]}
              onTab={() => setStreamStep("choices")}
              onUndo={() => setStreamStep("raw")}
            />
          )}

          {stateMode === "stream" && streamStep === "choices" && (
            <ZetaCapsule
              variant="candidates"
              themeId={themeId}
              candidates={streamChoices}
              selectedIndex={streamIndex}
              onSelect={(index) => {
                setStreamIndex(index);
                setStreamStep("hint");
              }}
            />
          )}

          {stateMode === "stream" && streamStep === "raw" && (
            <button
              type="button"
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: theme.textColor }}
              onClick={() => setStreamStep("hint")}
            >
              <kbd className="kbd-cap">Space</kbd>
              {isZh ? "重新转换" : "Convert again"}
            </button>
          )}

          {stateMode === "semantic" && (
            <ZetaCapsule
              variant="semantic"
              themeId={themeId}
              oldText="无赶方案"
              newText="无感方案"
              accepted={semanticAccepted}
              onAction={() => setSemanticAccepted((prev) => !prev)}
            />
          )}

          {stateMode === "privacy" && (
            <ZetaCapsule
              variant="privacy"
              themeId={themeId}
              label={isZh ? "隐私直通" : "Privacy bypass"}
              detail={isZh ? "零缓冲 · 零模型" : "Zero buffer · Zero LLM"}
            />
          )}
        </div>
      </div>

      {/* Bottom aligned single-row preset bar + non-wrapping CLI chip */}
      <div
        className="flex flex-col gap-3 border-t px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between"
        style={{
          borderColor: "var(--line)",
          backgroundColor: "var(--surface-raised)",
        }}
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
          {CAPSULE_THEME_ORDER.map((id) => {
            const preset = ZETA_CAPSULE_THEMES[id];
            const active = id === themeId;
            return (
              <button
                key={id}
                aria-pressed={active}
                type="button"
                onClick={() => {
                  setCopied(false);
                  setUserPickedTheme(true);
                  setThemeId(id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11.5px] whitespace-nowrap transition-all"
                style={{
                  backgroundColor: active ? "var(--ink)" : "var(--surface)",
                  borderColor: active ? "var(--ink)" : "var(--line)",
                  color: active ? "var(--paper)" : "var(--slate)",
                }}
              >
                <span
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: preset.background.slice(0, 7),
                    boxShadow: `inset 0 0 0 1.5px ${preset.accentColor}`,
                  }}
                />
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex max-w-full cursor-pointer items-center gap-2 self-center rounded-full border px-3 py-1 font-mono text-[11.5px] [overflow-wrap:anywhere] transition-colors lg:self-auto"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: copied ? "var(--emerald)" : "var(--line)",
            color: copied ? "var(--emerald)" : "var(--slate)",
          }}
        >
          <code>{cliCommand}</code>
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Copy
              className="h-3.5 w-3.5 shrink-0 opacity-70"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </div>
  );
}
