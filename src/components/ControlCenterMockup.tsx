import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Cpu, Palette } from "lucide-react";
import { version } from "../../package.json";
import ZetaCapsule, { type CapsuleThemeId } from "./ZetaCapsule";

interface ControlCenterMockupProps {
  locale: "en" | "zh";
}

type NavTab = "models" | "themes" | "doctor";

export default function ControlCenterMockup({
  locale,
}: ControlCenterMockupProps) {
  const isZh = locale === "zh";
  const [candidate, setCandidate] = useState(0);
  const [tab, setTab] = useState<NavTab>("models");
  const [isDark, setIsDark] = useState(true);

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

  const navItems: { id: NavTab; label: string; icon: typeof Cpu }[] = isZh
    ? [
        { id: "models", label: "AI 模型与引擎", icon: Cpu },
        { id: "themes", label: "外观主题工坊", icon: Palette },
        { id: "doctor", label: "健康体检 7/7", icon: Activity },
      ]
    : [
        { id: "models", label: "AI & Engines", icon: Cpu },
        { id: "themes", label: "Theme Studio", icon: Palette },
        { id: "doctor", label: "Diagnostics 7/7", icon: Activity },
      ];

  const doctorChecks = isZh
    ? [
        "zeta-daemon 守护进程在线 (IPC v1)",
        "Wayland zwp_input_method_v2 独占绑定正常",
        "Hyprland 原生窗口追踪 IPC 已连接",
        "librime 雾凇拼音 + 万象 N-gram 已就绪",
        "托管 llama-server (Vulkan) 响应 P50 28 ms",
        "密码框与终端隐私黑名单护栏已启用",
        "配置文件原子热重载监听正常",
      ]
    : [
        "zeta-daemon online over local IPC v1",
        "Wayland zwp_input_method_v2 bound exclusively",
        "Hyprland native window tracker connected",
        "librime rime-ice + wanxiang N-gram loaded",
        "Managed llama-server (Vulkan) P50 28 ms",
        "Password bypass & terminal deny list active",
        "Atomic config & theme hot-reload active",
      ];

  const capsuleTheme: CapsuleThemeId = isDark ? "macos-dark" : "macos-light";

  return (
    <div
      className="soft-card flex h-full w-full min-w-0 flex-col overflow-hidden"
      style={{ backgroundColor: "var(--surface-raised)" }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
        style={{
          borderColor: "var(--line)",
          backgroundColor: "var(--window-chrome)",
        }}
      >
        <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
        </div>
        <span
          className="truncate font-mono text-xs"
          style={{ color: "var(--slate)" }}
        >
          zeta-gui · v{version}
        </span>
        <span
          className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{
            backgroundColor: "var(--cobalt-soft)",
            color: "var(--cobalt)",
          }}
        >
          Tauri v2
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 sm:grid-cols-12">
        {/* Sidebar */}
        <div
          className="flex min-w-0 flex-col justify-between border-b p-4 sm:col-span-4 sm:border-r sm:border-b-0"
          style={{
            borderColor: "var(--line)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="min-w-0">
            <div
              className="mb-3 px-2 text-[11px] font-semibold"
              style={{ color: "var(--muted)" }}
            >
              Zeta Control
            </div>
            <div className="flex flex-wrap gap-1 sm:flex-col sm:flex-nowrap">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--cobalt-soft)"
                        : "transparent",
                      color: active ? "var(--cobalt)" : "var(--slate)",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="mt-5 hidden rounded-lg border p-3 sm:block"
            style={{
              backgroundColor: "var(--paper)",
              borderColor: "var(--line)",
            }}
          >
            <div className="flex items-center justify-between text-[11px]">
              <span
                className="inline-flex items-center gap-1.5 font-medium"
                style={{ color: "var(--emerald)" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {isZh ? "守护进程在线" : "Daemon Online"}
              </span>
              <span className="font-mono text-[10px]" style={{ color: "var(--muted)" }}>
                IPC v1
              </span>
            </div>
            <div
              className="mt-1 font-mono text-[10px]"
              style={{ color: "var(--muted)" }}
            >
              Hyprland · rime-ice + wanxiang
            </div>
          </div>
        </div>

        {/* Main Content Pane */}
        <div className="min-w-0 p-4 sm:col-span-8 sm:p-5">
          {tab === "models" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {/* L2 Local Sidecar */}
                <div
                  className="min-w-0 rounded-xl border p-3.5"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold whitespace-nowrap"
                      style={{ color: "var(--ink)" }}
                    >
                      {isZh ? "L2 本地托管模型" : "L2 Managed Sidecar"}
                    </span>
                    <span
                      className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap"
                      style={{
                        backgroundColor: "var(--emerald-soft)",
                        color: "var(--emerald)",
                      }}
                    >
                      Vulkan
                    </span>
                  </div>

                  <div
                    className="mt-3 rounded-lg border p-2.5"
                    style={{
                      backgroundColor: "var(--cobalt-soft)",
                      borderColor: "var(--cobalt)",
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        Qwen3 1.7B (Q4_K_M)
                      </span>
                      <span
                        className="shrink-0 text-[10px] font-medium"
                        style={{ color: "var(--cobalt)" }}
                      >
                        Active
                      </span>
                    </div>
                    <div
                      className="mt-0.5 font-mono text-[10px] tabular-nums"
                      style={{ color: "var(--slate)" }}
                    >
                      1.1 GB · P50 28 ms
                    </div>
                  </div>

                  <div
                    className="mt-2 rounded-lg border p-2.5"
                    style={{
                      backgroundColor: "var(--paper)",
                      borderColor: "var(--line)",
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-xs font-medium"
                        style={{ color: "var(--ink)" }}
                      >
                        Qwen3 0.6B (Q4_K_M)
                      </span>
                      <span
                        className="shrink-0 text-[10px]"
                        style={{ color: "var(--muted)" }}
                      >
                        462 MB
                      </span>
                    </div>
                  </div>
                </div>

                {/* L3 Cloud Guardrails */}
                <div
                  className="flex min-w-0 flex-col justify-between rounded-xl border p-3.5"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-xs font-semibold whitespace-nowrap"
                        style={{ color: "var(--ink)" }}
                      >
                        {isZh ? "L3 语境校验" : "L3 Verifier"}
                      </span>
                      <span
                        className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium whitespace-nowrap"
                        style={{
                          backgroundColor: "var(--cobalt-soft)",
                          color: "var(--cobalt)",
                        }}
                      >
                        {isZh ? "按需开启" : "Opt-in"}
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-2 text-[11px]">
                      <span className="whitespace-nowrap" style={{ color: "var(--muted)" }}>
                        {isZh ? "每日预算" : "Daily Cap"}
                      </span>
                      <span
                        className="font-mono whitespace-nowrap tabular-nums"
                        style={{ color: "var(--ink)" }}
                      >
                        $0.04 / $0.50
                      </span>
                    </div>
                    <div
                      className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: "var(--line)" }}
                    >
                      <div
                        className="h-full w-[12%] rounded-full"
                        style={{ backgroundColor: "var(--emerald)" }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
                    <span
                      className="rounded px-2 py-0.5"
                      style={{
                        backgroundColor: "rgba(239, 68, 68, 0.12)",
                        color: "#f87171",
                      }}
                    >
                      Terminal Denied
                    </span>
                    <span
                      className="rounded px-2 py-0.5"
                      style={{
                        backgroundColor: "var(--emerald-soft)",
                        color: "var(--emerald)",
                      }}
                    >
                      Candidate Guard
                    </span>
                  </div>
                </div>
              </div>

              {/* Zero-Plaintext Telemetry Bar */}
              <div
                className="min-w-0 rounded-xl border p-3.5"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs">
                  <span className="font-semibold" style={{ color: "var(--ink)" }}>
                    {isZh ? "本地零明文遥测" : "Zero-Plaintext Telemetry"}
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: "var(--muted)" }}>
                    {isZh ? "0 条明文记录" : "0 plaintext stored"}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-2.5">
                  {[
                    {
                      label: "L0 Sync P50",
                      val: "0.3 ms",
                      col: "var(--emerald)",
                    },
                    {
                      label: "L1 Sync P50",
                      val: "1.1 ms",
                      col: "var(--cobalt)",
                    },
                    {
                      label: isZh ? "隐私拦截" : "Privacy Blocks",
                      val: "142",
                      col: "var(--violet)",
                    },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="min-w-0 rounded-lg border px-2 py-2 sm:px-3"
                      style={{
                        backgroundColor: "var(--paper)",
                        borderColor: "var(--line)",
                      }}
                    >
                      <div
                        className="text-[10px] leading-tight"
                        style={{ color: "var(--muted)" }}
                      >
                        {m.label}
                      </div>
                      <div
                        className="mt-0.5 font-mono text-sm font-semibold whitespace-nowrap tabular-nums sm:text-base"
                        style={{ color: m.col }}
                      >
                        {m.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "themes" && (
            <div className="flex min-h-[250px] flex-col justify-between gap-4">
              <div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {isZh
                    ? "修改 theme.toml 后约 2 秒原子热重载"
                    : "Edits to theme.toml hot-reload within ~2 seconds"}
                </div>
              </div>
              <div
                className="flex min-w-0 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border p-4 sm:p-6"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--line)",
                }}
              >
                <ZetaCapsule
                  variant="candidates"
                  themeId={capsuleTheme}
                  candidates={["欢迎体验", "欢迎你", "幻影", "寰映"]}
                  selectedIndex={candidate}
                  onSelect={setCandidate}
                />
                <ZetaCapsule
                  variant="semantic"
                  themeId={capsuleTheme}
                  oldText="无赶方案"
                  newText="无感方案"
                />
              </div>
              <div
                className="font-mono text-[11px]"
                style={{ color: "var(--muted)" }}
              >
                ~/.config/zeta/theme.toml
              </div>
            </div>
          )}

          {tab === "doctor" && (
            <div className="space-y-2">
              {doctorChecks.map((check) => (
                <div
                  key={check}
                  className="flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--line)",
                    color: "var(--ink)",
                  }}
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--emerald)" }}
                    aria-hidden="true"
                  />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
