import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Candidates } from "./TypingDemo";
import { words } from "../previews.json";
import { navigateTabs } from "./tabNavigation";
import { useSiteTheme } from "./useSiteTheme";
import type { Locale } from "../i18n/content";
import "./capsule.css";

const themes = [
  ["light", "Light", "浅色", "#fff"],
  ["dark", "Dark", "深色", "#262629"],
] as const;

export default function CapsuleShowcase({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const [theme = "dark", setTheme] = useSiteTheme();
  const [state, setState] = useState("choices");
  const [chosen, setChosen] = useState("");
  const [applied, setApplied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (restoreFocus.current) {
      panel.current?.querySelector("button")?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [chosen]);
  function pick(word: string) {
    setChosen(word);
    restoreFocus.current = true;
  }
  const tabs = [
    ["choices", zh ? "候选词" : "Candidates", zh ? "选词" : "Words"],
    ["hint", zh ? "转换提示" : "Conversion", zh ? "转换" : "Hints"],
    ["suggest", zh ? "纠错建议" : "Correction", zh ? "纠错" : "Fixes"],
    ["privacy", zh ? "密码框" : "Password", zh ? "密码" : "Privacy"],
    ["voice", zh ? "语音输入" : "Voice", zh ? "语音" : "Voice"],
  ];
  function select(view: string) {
    setState(view);
    setChosen("");
    setApplied(false);
  }
  const correction = state === "suggest";
  const isPicker = state === "choices";
  const hint = state === "hint";
  const view = correction && applied ? "accepted" : state;
  const undo = correction ? applied : !applied;
  const alt = correction
    ? "视界和平 → 世界和平"
    : hint
      ? "世界 · Tab 视界 · Alt ⌫"
      : state === "privacy"
        ? "隐私直通"
        : zh
          ? "正在本地录音"
          : "Recording locally";
  return (
    <div className="studio">
      <div
        className="studio-tabs"
        role="tablist"
        aria-label={zh ? "候选窗示例" : "Panel examples"}
        onKeyDown={navigateTabs}
      >
        {tabs.map(([id, label, short]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={state === id}
            id={"tab-" + id}
            aria-controls="native-preview"
            tabIndex={state === id ? 0 : -1}
            onClick={() => select(id)}
          >
            <span>{label}</span>
            <span>{short}</span>
          </button>
        ))}
      </div>
      <div
        className="preview-surface"
        role="tabpanel"
        aria-labelledby={"tab-" + state}
        id="native-preview"
        ref={panel}
        tabIndex={correction || hint || isPicker ? undefined : 0}
        onKeyDown={(event) => {
          if (!event.altKey || event.nativeEvent.isComposing) return;
          if (event.key === "Backspace" && chosen) {
            event.preventDefault();
            pick("");
          } else if (
            ((correction || hint) && undo && event.key === "Backspace") ||
            (correction && !applied && event.key === "Enter")
          ) {
            event.preventDefault();
            setApplied(!applied);
          }
        }}
      >
        <p lang="zh-CN" aria-live="polite">
          {correction ? (
            applied ? (
              "世界和平"
            ) : (
              "视界和平"
            )
          ) : state === "privacy" ? (
            "••••••••"
          ) : state === "voice" ? (
            "语音输入"
          ) : (
            <>
              你好，<span>{isPicker ? chosen || "shijie" : applied ? "shijie" : words[0]}</span>
            </>
          )}
        </p>
        <div className="sample-panel" key={view}>
          {isPicker ? (
            chosen ? (
              <button type="button" onClick={() => pick("")}>
                <RotateCcw size={15} />
                {zh ? "重新选词" : "Choose another word"}
              </button>
            ) : (
              <Candidates zh={zh} theme={theme} onPick={pick} />
            )
          ) : (
            !(hint && applied) && (
              <img src={`/previews/macos-${theme}-${view}.webp`} alt={alt} loading="lazy" />
            )
          )}
        </div>
        <div className="studio-action">
          {isPicker &&
            (chosen
              ? zh
                ? "已选中「" + chosen + "」"
                : "Selected “" + chosen + "”"
              : zh
                ? "点选候选词，或聚焦后按数字键 1–5"
                : "Click a word or focus the list and press 1–5.")}
          {hint && !applied && (
            <button
              type="button"
              onClick={() => {
                select("choices");
                document.getElementById("tab-choices")?.focus({ preventScroll: true });
              }}
            >
              <kbd className="keycap">Tab</kbd>
              {zh ? "选词" : "Pick a word"}
            </button>
          )}
          {(correction || hint) && (
            <button type="button" onClick={() => setApplied(!applied)}>
              <kbd className="keycap">{undo ? "Alt + ⌫" : hint ? "Space" : "Alt + ↵"}</kbd>
              {undo ? (zh ? "撤回" : "Undo") : zh ? "确认" : "Apply"}
            </button>
          )}
          {state === "privacy" &&
            (zh ? "已识别的密码框会跳过转换。" : "Recognized password fields skip conversion.")}
          {state === "voice" &&
            (zh
              ? "录音界面示例，不会打开麦克风。"
              : "Recording example. Your microphone stays off.")}
        </div>
      </div>
      <div className="preset-row" role="group" aria-label={zh ? "配色方案" : "Color themes"}>
        {themes.map(([id, enLabel, zhLabel, bg]) => (
          <button
            type="button"
            key={id}
            aria-pressed={theme === id}
            onClick={() => {
              setTheme(id);
              if (isPicker || hint) select(state);
            }}
          >
            <i style={{ background: bg }}>
              <span />
            </i>
            {zh ? zhLabel : enLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
