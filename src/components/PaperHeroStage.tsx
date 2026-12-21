import { useEffect, useRef, useState } from "react";
import { navigateTabs } from "./tabNavigation";
import { CodeXml, MessageSquare, NotebookPen, RotateCcw, Terminal } from "lucide-react";
import ZetaCapsule, { type CapsuleThemeId } from "./ZetaCapsule";

export interface PaperScenario {
  id: "comment" | "chat" | "mixed" | "terminal";
  label: string;
  docTitle: string;
  modeTag: string;
  contextLines: { kind: "code" | "muted"; text: string }[];
  linePrefix: string;
  rawInput: string;
  committedText: string;
  homophones: string[];
  altPreview: string;
  triggerKey: "Space" | "Enter";
  latencyTag: string;
  passthrough?: boolean;
}

interface PaperHeroStageProps {
  locale: "en" | "zh";
  scenarios: PaperScenario[];
}

type StagePhase = "typing" | "hint" | "candidates" | "reverted";

const scenarioIcons = { comment: CodeXml, chat: MessageSquare, mixed: NotebookPen, terminal: Terminal };
const shortLabels = {
  en: { comment: "Code", chat: "Chat", mixed: "Mixed", terminal: "Terminal" },
  zh: { comment: "注释", chat: "聊天", mixed: "混输", terminal: "终端" },
};

function RustLine({ text }: { text: string }) {
  return text.split(/(\bpub\b|\bfn\b|&str|\w+!?(?=\()|"[^"]*")/g).map((part, i) => {
    if (i % 2 === 0) return part;
    const token = part.startsWith('"') ? "str" : /^(pub|fn|&str)$/.test(part) ? "kw" : "fn";
    return <span key={i} style={{ color: `var(--syn-${token})` }}>{part}</span>;
  });
}

export default function PaperHeroStage({
  locale,
  scenarios,
}: PaperHeroStageProps) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = useState<string>(
    scenarios[0]?.id ?? "comment"
  );
  const [typedLen, setTypedLen] = useState(0);
  const [phase, setPhase] = useState<StagePhase>("typing");
  const [candIdx, setCandIdx] = useState(0);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [runNonce, setRunNonce] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const timerRef = useRef<number | null>(null);

  const scenario = scenarios.find((s) => s.id === activeId) ?? scenarios[0];
  const capsuleTheme: CapsuleThemeId = isDark ? "macos-dark" : "macos-light";

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const flashKey = (key: string) => {
    setPressedKey(key);
    window.setTimeout(
      () => setPressedKey((cur) => (cur === key ? null : cur)),
      280
    );
  };

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setCandIdx(0);
    setFlash(false);

    if (reducedMotion) {
      setTypedLen(scenario.rawInput.length);
      setPhase("hint");
      return;
    }

    setTypedLen(0);
    setPhase("typing");

    let idx = 0;
    const step = () => {
      idx += 1;
      if (idx <= scenario.rawInput.length) {
        setTypedLen(idx);
        const ch = scenario.rawInput[idx - 1];
        timerRef.current = window.setTimeout(step, ch === " " ? 92 : 44);
      } else {
        timerRef.current = window.setTimeout(() => {
          flashKey(scenario.triggerKey);
          setPhase("hint");
          if (!scenario.passthrough) {
            setFlash(true);
            window.setTimeout(() => setFlash(false), 650);
          }
        }, 360);
      }
    };

    timerRef.current = window.setTimeout(step, 260);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [
    activeId,
    scenario.rawInput,
    scenario.triggerKey,
    scenario.passthrough,
    reducedMotion,
    runNonce,
  ]);

  const handleCommitNow = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    flashKey(scenario.triggerKey);
    setTypedLen(scenario.rawInput.length);
    setPhase("hint");
    if (!scenario.passthrough) {
      setFlash(true);
      window.setTimeout(() => setFlash(false), 650);
    }
  };

  const handleOpenCandidates = () => {
    if (scenario.passthrough) return;
    flashKey("Tab");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (phase !== "candidates") {
      setPhase("candidates");
      return;
    }
    setCandIdx((prev) => (prev + 1) % scenario.homophones.length);
  };

  const handleUndo = () => {
    if (scenario.passthrough) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    flashKey("Alt ⌫");
    setPhase((prev) => (prev === "reverted" ? "hint" : "reverted"));
  };

  const displayText =
    phase === "typing"
      ? scenario.rawInput.slice(0, typedLen)
      : phase === "reverted"
        ? scenario.rawInput
        : scenario.homophones[candIdx] ?? scenario.committedText;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div
        className="scenario-tabs"
        role="tablist"
        aria-label={isZh ? "输入场景" : "Typing scenarios"}
        onKeyDown={navigateTabs}
      >
        {scenarios.map((item) => {
          const Icon = scenarioIcons[item.id];
          const active = activeId === item.id;
          return (
            <button
              type="button"
              role="tab"
              key={item.id}
              id={`scenario-${item.id}`}
              aria-selected={active}
              aria-controls="typing-demo"
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveId(item.id)}
            >
              <Icon size={15} aria-hidden="true" />
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sm:hidden">{shortLabels[locale][item.id]}</span>
            </button>
          );
        })}
      </div>
      <div
        id="typing-demo"
        role="tabpanel"
        aria-labelledby={`scenario-${activeId}`}
        className="paper-sheet overflow-hidden"
      >
        {/* Whisper-quiet paper document header */}
        <div
          className="flex items-center justify-between gap-2 border-b px-4 py-2 sm:px-8"
          style={{ borderColor: "var(--line)" }}
        >
          <span
            className="font-mono text-xs font-medium"
            style={{ color: "var(--slate)" }}
          >
            {scenario.docTitle}
          </span>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <span
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums"
              style={{ color: "var(--slate)" }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    phase === "typing" ? "var(--cobalt)" : "var(--emerald)",
                }}
              />
              {scenario.modeTag}
            </span>
            <button
              type="button"
              onClick={() => setRunNonce((n) => n + 1)}
              aria-label={isZh ? "重播" : "Replay"}
              title={isZh ? "重播" : "Replay"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style={{ color: "var(--slate)" }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Serene editorial writing space */}
        <div
          className="min-h-[205px] px-4 py-6 sm:min-h-[220px] sm:px-8 sm:py-8"
        >
          <div className="space-y-1 font-mono text-[clamp(11px,3.45vw,14px)] leading-relaxed text-[var(--slate)]">
            {scenario.contextLines.map((line, idx) => (
              <div key={idx} className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                {scenario.id === "comment" && line.kind === "code"
                  ? <RustLine text={line.text} />
                  : line.text}
              </div>
            ))}
          </div>

          <div className="demo-line mt-3 text-[18px] leading-relaxed [overflow-wrap:anywhere] sm:text-[22px]">
            {scenario.linePrefix ? (
              <span
                className="whitespace-pre font-mono"
                style={{ color: "var(--slate)" }}
              >
                {scenario.linePrefix}
              </span>
            ) : null}
            <span
              className={`rounded-md px-0.5 transition-colors duration-300 ${
                scenario.passthrough || phase === "typing" || phase === "reverted"
                  ? "font-mono text-[15px] sm:text-[19px]"
                  : "font-normal"
              } ${flash ? "stream-flash" : ""}`}
              style={{ color: "var(--ink)" }}
            >
              {displayText}
            </span>
            <span className="typing-caret" aria-hidden="true" />
          </div>

          {/* 1:1 Authentic macOS Floating Capsule floating gently right under the line */}
          <div className="mt-3.5 min-h-11">
            {phase === "hint" && !scenario.passthrough && (
              <div className="capsule-enter">
                <ZetaCapsule
                  variant="stream"
                  themeId={capsuleTheme}
                  committedText={
                    scenario.homophones[candIdx] ?? scenario.committedText
                  }
                  altCandidate={candIdx === 0 ? scenario.altPreview : scenario.committedText}
                  onTab={handleOpenCandidates}
                  onUndo={handleUndo}
                />
              </div>
            )}

            {phase === "candidates" && !scenario.passthrough && (
              <div className="capsule-enter">
                <ZetaCapsule
                  variant="candidates"
                  themeId={capsuleTheme}
                  candidates={scenario.homophones}
                  selectedIndex={candIdx}
                  onSelect={(idx) => {
                    setCandIdx(idx);
                    setPhase("hint");
                  }}
                />
              </div>
            )}

            {phase === "typing" && (
              <div
                className="inline-flex items-center gap-2 pt-2 text-xs"
                style={{ color: "var(--slate)" }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--cobalt)" }}
                />
                <span>
                  {isZh
                    ? "英文原生直通 · 零弹窗打断"
                    : "Native English pass-through · Zero popup"}
                </span>
              </div>
            )}

            {phase === "hint" && scenario.passthrough && (
              <div
                className="inline-flex items-center gap-2 pt-2 text-xs"
                style={{ color: "var(--emerald)" }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--emerald)" }}
                />
                <span>
                  {isZh
                    ? "L0 终端语法直通 · 保持半角标点"
                    : "L0 terminal pass-through · Half-width punctuation"}
                </span>
              </div>
            )}

            {phase === "reverted" && (
              <div
                className="inline-flex items-center gap-2 pt-2 text-xs"
                style={{ color: "var(--slate)" }}
              >
                <span>
                  {isZh ? "已还原原始 ASCII" : "Reverted to raw ASCII"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quiet tactile keystroke whisper footer */}
        <div
          className="flex items-center justify-between gap-3 border-t px-3 py-3 text-xs sm:px-8"
          style={{
            borderColor: "var(--line)",
            backgroundColor: "var(--window-chrome)",
            color: "var(--slate)",
          }}
        >
          <div className="demo-keys flex items-center gap-5">
            <button
              type="button"
              onClick={handleCommitNow}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
            >
              <kbd
                className={`kbd-cap transition-transform ${
                  pressedKey === "Space" || pressedKey === "Enter"
                    ? "kbd-pressed"
                    : ""
                }`}
              >
                {scenario.triggerKey}
              </kbd>
              <span>
                {scenario.passthrough
                  ? isZh
                    ? "直接执行"
                    : "Execute"
                  : isZh
                    ? "原地替换"
                    : "Replace"}
              </span>
            </button>

            {!scenario.passthrough && (
              <>
                <button
                  type="button"
                  onClick={handleOpenCandidates}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
                >
                  <kbd
                    className={`kbd-cap transition-transform ${
                      pressedKey === "Tab" ? "kbd-pressed" : ""
                    }`}
                  >
                    Tab
                  </kbd>
                  <span>{isZh ? "同音候选" : "Homophones"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleUndo}
                  className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
                >
                  <kbd
                    className={`kbd-cap transition-transform ${
                      pressedKey === "Alt ⌫" ? "kbd-pressed" : ""
                    }`}
                  >
                    Alt ⌫
                  </kbd>
                  <span>{isZh ? "撤回翻转" : "Undo & flip"}</span>
                </button>
              </>
            )}
          </div>

          <span className="hidden font-mono tabular-nums sm:inline">
            {scenario.latencyTag}
          </span>
        </div>
      </div>
    </div>
  );
}
