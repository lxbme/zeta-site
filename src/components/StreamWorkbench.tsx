import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { ScenarioDemo } from "../i18n/content";

interface StreamWorkbenchProps {
  scenarios: ScenarioDemo[];
  replayLabel: string;
  commitLabel: string;
  undoLabel: string;
  tabHint: string;
  undoHint: string;
  statusTyping: string;
  statusCommitted: string;
  statusReverted: string;
}

type Phase = "typing" | "committed" | "reverted";

export default function StreamWorkbench({
  scenarios,
  replayLabel,
  commitLabel,
  undoLabel,
  tabHint,
  undoHint,
  statusTyping,
  statusCommitted,
  statusReverted,
}: StreamWorkbenchProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [runNonce, setRunNonce] = useState(0);
  const timerRef = useRef<number | null>(null);

  const scenario = scenarios[scenarioIdx] ?? scenarios[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setCandidateIdx(0);

    if (reducedMotion) {
      setTypedLen(scenario.rawInput.length);
      setPhase("committed");
      return;
    }

    setTypedLen(0);
    setPhase("typing");

    let idx = 0;
    const step = () => {
      idx += 1;
      if (idx <= scenario.rawInput.length) {
        setTypedLen(idx);
        const char = scenario.rawInput[idx - 1];
        const delay = char === " " ? 115 : 54;
        timerRef.current = window.setTimeout(step, delay);
      } else {
        timerRef.current = window.setTimeout(() => {
          setPhase("committed");
        }, 420);
      }
    };

    timerRef.current = window.setTimeout(step, 260);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [scenarioIdx, scenario.rawInput, reducedMotion, runNonce]);

  const handleSelectScenario = (index: number) => {
    setScenarioIdx(index);
  };

  const handleReplay = () => {
    setRunNonce((n) => n + 1);
  };

  const handleCommitNow = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setTypedLen(scenario.rawInput.length);
    setPhase("committed");
    setCandidateIdx(0);
  };

  const handleCycleHomophone = () => {
    if (scenario.homophones.length <= 1) return;
    if (phase !== "committed") {
      handleCommitNow();
      return;
    }
    setCandidateIdx((prev) => (prev + 1) % scenario.homophones.length);
  };

  const handleUndo = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setTypedLen(scenario.rawInput.length);
    setPhase((prev) => (prev === "reverted" ? "committed" : "reverted"));
  };

  const activeText =
    phase === "typing"
      ? scenario.rawInput.slice(0, typedLen)
      : phase === "reverted"
        ? scenario.undoText
        : scenario.homophones[candidateIdx] ?? scenario.committedText;

  const isTerminal = scenario.id === "terminal";
  const statusLine =
    phase === "typing"
      ? statusTyping
      : phase === "reverted"
        ? statusReverted
        : statusCommitted;

  return (
    <div className="workbench-window overflow-hidden">
      {/* Scenario selector bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        style={{
          backgroundColor: "var(--window-chrome)",
          borderColor: "var(--line)",
        }}
      >
        <div className="flex flex-wrap items-center gap-1" role="tablist">
          {scenarios.map((item, index) => {
            const active = index === scenarioIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectScenario(index)}
                className="cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--paper)" : "transparent",
                  color: active ? "var(--ink)" : "var(--slate)",
                  border: active
                    ? "1px solid var(--line)"
                    : "1px solid transparent",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span
          className="text-xs font-medium"
          style={{ color: "var(--slate)" }}
        >
          {scenario.windowTitle}
        </span>
      </div>

      {/* Live editor canvas */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span
            className="inline-flex items-center gap-1.5 font-medium"
            style={{ color: "var(--slate)" }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  phase === "committed"
                    ? "var(--emerald)"
                    : phase === "reverted"
                      ? "var(--violet)"
                      : "var(--cobalt)",
              }}
            />
            {statusLine}
          </span>
          <span
            className="rounded px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: "var(--cobalt-soft)",
              color: "var(--cobalt)",
            }}
          >
            {scenario.engineBadge}
          </span>
        </div>

        <div
          className="rounded-lg border p-4 font-mono text-sm leading-relaxed sm:text-[15px]"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
            minHeight: "10.5rem",
          }}
        >
          {scenario.prefixLines.map((line, i) => (
            <div
              key={i}
              className="flex gap-3"
              style={{ color: "var(--muted)" }}
            >
              <span className="w-5 select-none text-right tabular-nums opacity-65">
                {11 + i}
              </span>
              <span className="break-all">{line}</span>
            </div>
          ))}

          <div className="mt-1 flex gap-3">
            <span
              className="w-5 select-none text-right tabular-nums opacity-65"
              style={{ color: "var(--muted)" }}
            >
              {11 + scenario.prefixLines.length}
            </span>
            <div className="min-w-0 flex-1 break-words">
              <span style={{ color: "var(--slate)" }}>
                {scenario.linePrefix}
              </span>
              <span
                className="rounded px-0.5 transition-colors"
                style={{
                  color: "var(--ink)",
                  backgroundColor:
                    phase === "committed" && !isTerminal
                      ? "var(--cobalt-soft)"
                      : "transparent",
                }}
              >
                {activeText}
              </span>
              <span className="typing-caret" aria-hidden="true" />
            </div>
          </div>

          {/* Authentic Zeta floating capsule beneath active line */}
          <div className="mt-4 pl-8">
            {phase === "committed" && !isTerminal ? (
              <div
                className="inline-flex flex-wrap items-center gap-1.5 rounded-full border px-2 py-1.5 text-xs shadow-sm"
                style={{
                  backgroundColor: "var(--paper)",
                  borderColor: "var(--line-strong)",
                }}
              >
                {scenario.homophones.map((cand, idx) => {
                  const selected = idx === candidateIdx;
                  return (
                    <button
                      key={cand}
                      type="button"
                      onClick={() => setCandidateIdx(idx)}
                      className="cursor-pointer rounded-full px-2.5 py-1 font-sans text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: selected
                          ? "var(--cobalt)"
                          : "transparent",
                        color: selected ? "#ffffff" : "var(--ink)",
                      }}
                    >
                      <span className="mr-1 tabular-nums opacity-80">
                        {idx + 1}
                      </span>
                      {cand}
                    </button>
                  );
                })}
                <span
                  className="mx-1 hidden h-3.5 w-px sm:inline-block"
                  style={{ backgroundColor: "var(--line)" }}
                />
                <span
                  className="hidden items-center gap-1 pr-1 font-sans text-[11px] sm:inline-flex"
                  style={{ color: "var(--slate)" }}
                >
                  <kbd className="kbd-cap">Tab</kbd>
                  <span>{tabHint}</span>
                </span>
              </div>
            ) : (
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-sans text-xs"
                style={{
                  backgroundColor: "var(--paper)",
                  borderColor: "var(--line)",
                  color: "var(--slate)",
                }}
              >
                <span>{scenario.contextTag}</span>
                <kbd className="kbd-cap">{scenario.triggerKey}</kbd>
              </div>
            )}
          </div>
        </div>

        {/* Interactive controls + concise explanation */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p
            className="max-w-[54ch] text-xs leading-relaxed"
            style={{ color: "var(--slate)" }}
          >
            {scenario.explanation}
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
              style={{
                backgroundColor: "var(--paper)",
                borderColor: "var(--line-strong)",
                color: "var(--ink)",
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {replayLabel}
            </button>

            {phase === "typing" ? (
              <button
                type="button"
                onClick={handleCommitNow}
                className="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium text-white transition-colors"
                style={{ backgroundColor: "var(--cobalt)" }}
              >
                {commitLabel}
              </button>
            ) : !isTerminal ? (
              <>
                <button
                  type="button"
                  onClick={handleCycleHomophone}
                  className="cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: "var(--paper)",
                    borderColor: "var(--line-strong)",
                    color: "var(--ink)",
                  }}
                >
                  Tab
                </button>
                <button
                  type="button"
                  onClick={handleUndo}
                  title={undoHint}
                  className="cursor-pointer rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor:
                      phase === "reverted"
                        ? "var(--cobalt-soft)"
                        : "var(--paper)",
                    borderColor:
                      phase === "reverted"
                        ? "var(--cobalt)"
                        : "var(--line-strong)",
                    color:
                      phase === "reverted" ? "var(--cobalt)" : "var(--ink)",
                  }}
                >
                  {undoLabel}
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
