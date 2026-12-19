import { useState } from "react";

interface ArchitectureDiagramProps {
  locale: "en" | "zh";
}

function DownArrow({ color = "var(--line-strong)" }: { color?: string }) {
  return (
    <div className="flex justify-center py-2" aria-hidden="true">
      <svg width="16" height="22" viewBox="0 0 16 22" fill="none">
        <path
          d="M8 1V19M3.5 14.5L8 19.5L12.5 14.5"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function ArchitectureDiagram({
  locale,
}: ArchitectureDiagramProps) {
  const isZh = locale === "zh";
  const [activeTier, setActiveTier] = useState<string>("L0");

  const coreModules = isZh
    ? [
        { id: "L0", title: "L0 原样直通", sub: "<1 ms · 代码 / URL", color: "#3b76f6" },
        { id: "L0", title: "密码框硬隔离", sub: "零缓冲 · 零外发", color: "#3b76f6" },
        { id: "L0", title: "行内表达式护栏", sub: 'print("aaa") 保护', color: "#3b76f6" },
        { id: "L1", title: "L1 librime", sub: "雾凇 + 万象 N-gram", color: "#6366f1" },
        { id: "L1", title: "中英混合切分", sub: "保留大小写 + 间距", color: "#6366f1" },
        { id: "L1", title: "会话热词记忆", sub: "30 分钟温和学习", color: "#6366f1" },
        { id: "L2", title: "L2 本地重排", sub: "llama-server", color: "#8b5cf6" },
        { id: "L3", title: "L3 语义校验", sub: "云端按需 · 防幻觉", color: "#10b981" },
        { id: "L1", title: "单键纠偏", sub: "Tab / Alt ⌫ 纠偏", color: "#6366f1" },
      ]
    : [
        { id: "L0", title: "L0 Pass-through", sub: "<1 ms · Code / URL", color: "#3b76f6" },
        { id: "L0", title: "Password Bypass", sub: "Zero-buf · Hardware", color: "#3b76f6" },
        { id: "L0", title: "Inline-Expr Guard", sub: 'Protects print("aaa")', color: "#3b76f6" },
        { id: "L1", title: "L1 librime", sub: "rime-ice + N-gram", color: "#6366f1" },
        { id: "L1", title: "Mixed Splitter", sub: "CJK / Latin + Case", color: "#6366f1" },
        { id: "L1", title: "Session Hotwords", sub: "30-min gentle bias", color: "#6366f1" },
        { id: "L2", title: "L2 Local Rerank", sub: "llama-server", color: "#8b5cf6" },
        { id: "L3", title: "L3 Verifier", sub: "Opt-in cloud guard", color: "#10b981" },
        { id: "L1", title: "Undo & Flip", sub: "Alt ⌫ / Tab instant", color: "#6366f1" },
      ];

  const outputs = isZh
    ? [
        { title: "原地无感替换", sub: "stream_replace" },
        { title: "悬浮胶囊", sub: "Cairo / Pango 2x" },
        { title: "Waybar 托盘", sub: "SNI 快捷菜单" },
      ]
    : [
        { title: "In-Place Commit", sub: "stream_replace" },
        { title: "Floating Capsule", sub: "Cairo / Pango 2x" },
        { title: "Waybar Tray", sub: "SNI Quick Menu" },
      ];

  return (
    <div className="soft-card min-w-0 overflow-hidden p-4 sm:p-7">
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* LEFT: INPUT PLANE */}
        <div
          className="flex min-w-0 flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-6"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
              <span
                className="text-xs font-semibold tracking-wide"
                style={{ color: "var(--ink)" }}
              >
                {isZh ? "输入面 · Input Plane" : "Input Plane"}
              </span>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
              style={{
                backgroundColor: "rgba(139, 92, 246, 0.12)",
                color: "var(--violet)",
              }}
            >
              {isZh ? "100% 可离线" : "100% Offline"}
            </span>
          </div>

          {/* Wayland Compositor Node */}
          <div
            className="mt-4 rounded-lg border px-4 py-3 text-center"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "var(--line)",
            }}
          >
            <div className="text-xs font-semibold" style={{ color: "var(--ink)" }}>
              {isZh ? "Wayland 合成器与活动窗口" : "Wayland Compositor & Active App"}
            </div>
            <div
              className="mt-1 font-mono text-[11px]"
              style={{ color: "var(--muted)" }}
            >
              Hyprland · Sway · Niri · wlroots
            </div>
          </div>

          <DownArrow />

          {/* Core Engine */}
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "rgba(139, 92, 246, 0.28)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {isZh ? "Zeta 核心引擎 (zeta-daemon)" : "Zeta Core Engine (zeta-daemon)"}
                </div>
              </div>
              <div className="flex items-center gap-1">
                {["L0", "L1", "L2", "L3"].map((tier) => {
                  const selected = activeTier === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setActiveTier(tier)}
                      className="cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] font-medium transition-colors"
                      style={{
                        backgroundColor: selected
                          ? "var(--cobalt)"
                          : "var(--surface)",
                        color: selected ? "#ffffff" : "var(--slate)",
                      }}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {coreModules.map((mod) => {
                const highlighted = activeTier === mod.id;
                return (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => setActiveTier(mod.id)}
                    className="min-w-0 cursor-pointer rounded-lg border px-2 py-2 text-left transition-all sm:px-2.5"
                    style={{
                      backgroundColor: highlighted
                        ? "var(--cobalt-soft)"
                        : "var(--surface)",
                      borderColor: highlighted ? mod.color : "var(--line)",
                    }}
                  >
                    <div
                      className="[overflow-wrap:anywhere] text-[11px] font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {mod.title}
                    </div>
                    <div
                      className="mt-0.5 [overflow-wrap:anywhere] font-mono text-[10px]"
                      style={{ color: "var(--muted)" }}
                    >
                      {mod.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <DownArrow />

          {/* Outputs */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
            {outputs.map((out) => (
              <div
                key={out.title}
                className="min-w-0 rounded-lg border px-3 py-2.5 text-center"
                style={{
                  backgroundColor: "var(--paper)",
                  borderColor: "var(--line)",
                }}
              >
                <div
                  className="text-[11px] font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {out.title}
                </div>
                <div
                  className="mt-0.5 font-mono text-[10px]"
                  style={{ color: "var(--muted)" }}
                >
                  {out.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER IPC BRIDGE (Desktop horizontal / Mobile vertical) */}
        <div
          className="flex flex-row items-center justify-center gap-3 py-1 lg:col-span-1 lg:flex-col lg:py-0"
          aria-hidden="true"
        >
          <svg
            width="44"
            height="18"
            viewBox="0 0 44 18"
            fill="none"
            className="hidden lg:block"
          >
            <path
              d="M42 9H4M10 3.5L4 9L10 14.5"
              stroke="var(--cobalt)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--line)",
              color: "var(--slate)",
            }}
          >
            IPC v1
          </span>
          <svg
            width="44"
            height="18"
            viewBox="0 0 44 18"
            fill="none"
            className="hidden lg:block"
          >
            <path
              d="M2 9H40M34 3.5L40 9L34 14.5"
              stroke="var(--violet)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* RIGHT: CONTROL PLANE */}
        <div
          className="flex min-w-0 flex-col justify-between rounded-xl border p-4 sm:p-5 lg:col-span-5"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#3b76f6]" />
              <span
                className="text-xs font-semibold tracking-wide"
                style={{ color: "var(--ink)" }}
              >
                {isZh ? "控制面 · Control Plane" : "Control Plane"}
              </span>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
              style={{
                backgroundColor: "var(--emerald-soft)",
                color: "var(--emerald)",
              }}
            >
              {isZh ? "UDS / Named Pipe" : "UDS / Named Pipe"}
            </span>
          </div>

          {/* Control Clients */}
          <div
            className="mt-4 rounded-xl border p-4"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "rgba(59, 118, 246, 0.25)",
            }}
          >
            <div
              className="text-xs font-semibold"
              style={{ color: "var(--cobalt)" }}
            >
              {isZh ? "控制客户端" : "Control Clients"}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(isZh
                ? ["zeta-gui", "zeta-cli", "3 步向导"]
                : ["zeta-gui", "zeta-cli", "3-Step Wizard"]
              ).map((item) => (
                <div
                  key={item}
                  className="min-w-0 rounded-md border px-2 py-2 text-center font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                    color: "var(--ink)",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <DownArrow color="var(--cobalt)" />

          {/* Config, Memory & Assets */}
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "var(--line)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--ink)" }}
              >
                {isZh ? "配置、记忆与资产" : "Config, Memory & Assets"}
              </span>
              <span
                className="text-[10px]"
                style={{ color: "var(--muted)" }}
              >
                {isZh ? "原子热重载" : "Atomic hot-reload"}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["config / theme", "SQLite", "GGUF / Rime"].map((item) => (
                <div
                  key={item}
                  className="min-w-0 rounded-md border px-2 py-2 text-center font-mono text-[10.5px]"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                    color: "var(--slate)",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <DownArrow color="var(--violet)" />

          {/* Observability & Guardrails */}
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "var(--line)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--ink)" }}
              >
                {isZh ? "零明文观测与护栏" : "Observability & Guardrails"}
              </span>
              <span
                className="text-[10px]"
                style={{ color: "var(--emerald)" }}
              >
                {isZh ? "零明文" : "Zero plaintext"}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(isZh
                ? ["P50 / P99", "Doctor 7/7", "费用熔断"]
                : ["P50 / P99", "Doctor 7/7", "Budget Cap"]
              ).map((item) => (
                <div
                  key={item}
                  className="min-w-0 rounded-md border px-2 py-2 text-center font-mono text-[10.5px]"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                    color: "var(--slate)",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
