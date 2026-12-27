import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Locale } from "../i18n/content";
import { words } from "../previews.json";
import { useSiteTheme, type Theme } from "./useSiteTheme";
import "./typing.css";

const indent = "    ";

// All five sample candidates have the same width in the native renderer.
export function Candidates({
  theme,
  onPick,
  zh,
}: {
  theme: Theme;
  onPick: (word: string) => void;
  zh: boolean;
}) {
  return (
    <div
      className="native-options"
      role="group"
      aria-label={zh ? "选择候选词" : "Pick a word"}
      onKeyDown={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing) return;
        const word = words[Number(event.key) - 1];
        if (word) {
          event.preventDefault();
          onPick(word);
        }
      }}
    >
      <img src={`/previews/macos-${theme}-choices.webp`} width="1155" height="180" alt="" />
      <div>
        {words.map((word, i) => (
          <button
            key={word}
            type="button"
            lang="zh-CN"
            aria-label={`${i + 1} ${word}`}
            aria-keyshortcuts={String(i + 1)}
            onClick={() => onPick(word)}
          />
        ))}
      </div>
    </div>
  );
}

const pinyin = "shijie";
export default function TypingDemo({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const [text, setText] = useState(words[0]);
  const [mode, setMode] = useState<"typing" | "hint" | "choices" | "picked">("choices");
  const [theme = "dark"] = useSiteTheme();
  const popup = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (restoreFocus.current) {
      popup.current?.querySelector("button")?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [mode]);

  function play() {
    window.clearTimeout(timer.current);
    setText(words[0]);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("hint");
      timer.current = window.setTimeout(() => setMode("choices"), 900);
      return;
    }
    setMode("typing");
    let count = 0;
    function type() {
      setText(pinyin.slice(0, ++count));
      if (count < pinyin.length) {
        timer.current = window.setTimeout(type, 112);
        return;
      }
      timer.current = window.setTimeout(() => {
        setText(words[0]);
        setMode("hint");
        timer.current = window.setTimeout(() => setMode("choices"), 900);
      }, 620);
    }
    type();
  }

  function pick(word: string) {
    setText(word);
    setMode("picked");
    restoreFocus.current = true;
  }
  return (
    <figure
      className="editor"
      aria-label={zh ? "代码注释选词示例" : "Example of choosing a word in a code comment"}
    >
      <figcaption>
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>main.rs</span>
        <button type="button" onClick={play}>
          <RotateCcw size={15} aria-hidden="true" />
          {zh ? "重播" : "Replay"}
        </button>
      </figcaption>
      <div className="code-lines">
        <code>
          <b>fn</b> <em>main</em>() {"{"}
        </code>
        <code>
          {indent}
          <b>let</b> msg = <strong>"Hello, world!"</strong>;
        </code>
        <code>
          {indent}
          <em>println!</em>(<strong>{'"{msg}"'}</strong>);
        </code>
        <code className="annotation" lang="zh-CN">
          {indent}// 你好，<span>{text}</span>
          <i />
        </code>
        <code>{"}"}</code>
        <div className="word-popup" ref={popup}>
          {mode === "choices" && <Candidates theme={theme} onPick={pick} zh={zh} />}
          {mode === "hint" && (
            <img
              className="hint-image"
              src={`/previews/macos-${theme}-hint.webp`}
              width="723"
              height="180"
              alt="世界"
            />
          )}
          {mode === "picked" && (
            <button
              type="button"
              className="reopen"
              onClick={() => {
                restoreFocus.current = true;
                setText(words[0]);
                setMode("choices");
              }}
            >
              {zh ? "重新选词" : "Choose another word"}
            </button>
          )}
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {mode === "typing" ? "" : "你好，" + text}
      </span>
    </figure>
  );
}
