import { useState } from "react";
import { CodeXml, MessageSquare, NotebookPen, Terminal } from "lucide-react";
import { navigateTabs } from "./tabNavigation";
import type { Locale, SiteContent } from "../i18n/content";

const icons = [CodeXml, MessageSquare, NotebookPen, Terminal];

export default function InputExamples({
  locale,
  items,
}: {
  locale: Locale;
  items: SiteContent["moments"]["items"];
}) {
  const zh = locale === "zh";
  const [index, setIndex] = useState(0);
  const [converted, setConverted] = useState(false);
  const item = items[index];
  return (
    <div
      className="examples"
      onKeyDown={(event) => {
        if (converted && event.altKey && event.key === "Backspace") {
          event.preventDefault();
          setConverted(false);
        }
      }}
    >
      <div
        className="contexts"
        role="tablist"
        aria-label={zh ? "输入示例" : "Typing examples"}
        onKeyDown={navigateTabs}
      >
        {items.map(({ label }, i) => {
          const Icon = icons[i];
          return (
            <button
              key={label}
              type="button"
              role="tab"
              id={`context-${i}`}
              aria-selected={i === index}
              tabIndex={index === i ? 0 : -1}
              aria-controls="comparison"
              onClick={() => {
                setIndex(i);
                setConverted(false);
              }}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="comparison" aria-labelledby={`context-${index}`}>
        <p className="sample-line" aria-live="polite">
          <code key={Number(converted)} lang="zh-CN">
            {converted ? item.after : item.before}
          </code>
        </p>
        <div className="sample-actions">
          <button type="button" onClick={() => setConverted(!converted)}>
            <kbd className="keycap">
              {converted ? (item.before === item.after ? "↺" : "Alt + ⌫") : "Space"}
            </kbd>
            {converted
              ? item.before === item.after
                ? zh
                  ? "重来"
                  : "Reset"
                : zh
                  ? "撤回"
                  : "Undo"
              : zh
                ? "按空格"
                : "Press Space"}
          </button>
          {converted && <p>{item.note}</p>}
        </div>
      </div>
    </div>
  );
}
