import { version } from "../../package.json";
import type { PaperScenario } from "../components/PaperHeroStage";

export type Locale = "en" | "zh";

export interface QuietMoment {
  context: string;
  typed: string;
  output: string;
  note: string;
}

export interface PipelineTier {
  tier: string;
  name: string;
  latency: string;
  runtime: string;
  description: string;
  accent: string;
}

export interface PrivacyPoint {
  title: string;
  detail: string;
}

export interface CompatRow {
  platform: string;
  status: "full" | "experimental" | "unsupported" | "planned";
  statusLabel: string;
  notes: string;
}

export interface InstallTab {
  id: string;
  label: string;
  summary: string;
  code: string;
  note: string;
}

export interface RoadmapPhase {
  phase: string;
  status: "done" | "next" | "planned";
  statusLabel: string;
  title: string;
  detail: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    switchLocaleHref: string;
    switchLocaleLabel: string;
  };
  nav: {
    moments: string;
    capsule: string;
    architecture: string;
    privacy: string;
    install: string;
    github: string;
    downloadCta: string;
    themeToggleLabel: string;
  };
  hero: {
    tagline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scenarios: PaperScenario[];
  };
  moments: {
    heading: string;
    items: QuietMoment[];
  };
  capsule: {
    heading: string;
    compositorList: { name: string; mechanism: string }[];
  };
  architecture: {
    heading: string;
    docsLinkLabel: string;
    tiers: PipelineTier[];
  };
  privacyCockpit: {
    headingLine1: string;
    headingLine2: string;
    capsuleLabel: string;
    capsuleDetail: string;
    points: PrivacyPoint[];
  };
  install: {
    heading: string;
    copyLabel: string;
    copiedLabel: string;
    releasesLinkLabel: string;
    tabs: InstallTab[];
    compatHeading: string;
    compatRows: CompatRow[];
    roadmapHeading: string;
    roadmapPhases: RoadmapPhase[];
  };
  footer: {
    tagline: string;
    colProject: string;
    colDocs: string;
    colCommunity: string;
    licenseNote: string;
    acknowledgments: string;
  };
}

export const RELEASE_TAG = `v${version}`;
export const GITHUB_REPO = "https://github.com/lxbme/Zeta";
export const GITHUB_RELEASES = "https://github.com/lxbme/Zeta/releases";
export const GITHUB_ISSUES = "https://github.com/lxbme/Zeta/issues";
export const GITHUB_ARCH_DOC =
  "https://github.com/lxbme/Zeta/blob/main/docs/architecture.md";
export const GITHUB_ROADMAP_DOC =
  "https://github.com/lxbme/Zeta/blob/main/docs/roadmap.md";
export const GITHUB_LICENSE = "https://github.com/lxbme/Zeta/blob/main/LICENSE";

export const contentByLocale: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: "Zeta — Offline Chinese & English Input Method for Linux Wayland",
      description:
        "Zeta is an open-source input method for Linux Wayland. Type code in English and press Space to convert pinyin to Chinese without switching modes.",
      switchLocaleHref: "/zh/",
      switchLocaleLabel: "简体中文",
    },
    nav: {
      moments: "Contexts",
      capsule: "Capsule",
      architecture: "Architecture",
      privacy: "Privacy",
      install: "Install",
      github: "GitHub",
      downloadCta: `Install ${RELEASE_TAG}`,
      themeToggleLabel: "Switch light or dark theme",
    },
    hero: {
      tagline: "Code and Chinese, effortless as paper.",
      subtitle:
        "Offline-first Rust input method for Linux Wayland. Native English under 1 ms; Chinese appears in-place on Space.",
      primaryCta: `Install ${RELEASE_TAG}`,
      secondaryCta: "GitHub",
      scenarios: [
        {
          id: "comment",
          label: "Code comment",
          docTitle: "engine.rs",
          modeTag: "CommentBilingual",
          contextLines: [
            { kind: "code", text: "pub fn process_span(buf: &str) {" },
            { kind: "code", text: '  println!("aaa");' },
          ],
          linePrefix: "  // ",
          rawInput: "dayin aaa de zhi",
          committedText: "打印 aaa 的值",
          homophones: ["打印 aaa 的值", "打印 aaa 德智", "大印 aaa 的值"],
          altPreview: "打印 aaa 德智",
          triggerKey: "Space",
          latencyTag: "L1 · 1.1 ms",
        },
        {
          id: "chat",
          label: "Inline-code chat",
          docTitle: "Element",
          modeTag: "ChatMixed",
          contextLines: [
            { kind: "muted", text: "Thread: Rust stdout buffering" },
          ],
          linePrefix: "",
          rawInput: 'yong print("aaa") shuchu',
          committedText: '用 print("aaa") 输出',
          homophones: [
            '用 print("aaa") 输出',
            '用 print("aaa") 书橱',
            '永 print("aaa") 输出',
          ],
          altPreview: '用 print("aaa") 书橱',
          triggerKey: "Space",
          latencyTag: "L1 · 1.4 ms",
        },
        {
          id: "mixed",
          label: "Unspaced mixed",
          docTitle: "notes.md",
          modeTag: "MixedSplit",
          contextLines: [{ kind: "muted", text: `## Release ${RELEASE_TAG}` }],
          linePrefix: "- ",
          rawInput: "xiufule zhege bug shangchuandaoGithub",
          committedText: "修复了这个 bug 上传到 Github",
          homophones: [
            "修复了这个 bug 上传到 Github",
            "修复了这个 bug 上传到 GitHub",
          ],
          altPreview: "上传到 GitHub",
          triggerKey: "Space",
          latencyTag: "L1 · 2.1 ms",
        },
        {
          id: "terminal",
          label: "Terminal",
          docTitle: "ghostty",
          modeTag: "L0 Pass-through",
          contextLines: [{ kind: "code", text: "~/Projects/Zeta (main)" }],
          linePrefix: "$ ",
          rawInput: 'git commit -m "fix parser"',
          committedText: 'git commit -m "fix parser"',
          homophones: ['git commit -m "fix parser"'],
          altPreview: "",
          triggerKey: "Enter",
          latencyTag: "L0 · 0.3 ms",
          passthrough: true,
        },
      ],
    },
    moments: {
      heading: "Understands every line you write",
      items: [
        {
          context: "Terminal & code",
          typed: 'git commit -m "fix bug"',
          output: 'git commit -m "fix bug"',
          note: "L0 <1 ms pass-through",
        },
        {
          context: "Code comments",
          typed: "// dayin aaa de zhi",
          output: "// 打印 aaa 的值",
          note: "Keeps hotword aaa",
        },
        {
          context: "Chat + inline code",
          typed: 'yong print("aaa") shuchu',
          output: '用 print("aaa") 输出',
          note: 'Shields print("aaa")',
        },
        {
          context: "Unspaced mixed",
          typed: "shangchuandaoGithub",
          output: "上传到 Github",
          note: "Preserves case & spacing",
        },
      ],
    },
    capsule: {
      heading: "Native Wayland floating capsule",
      compositorList: [
        { name: "Hyprland", mechanism: "Native socket IPC" },
        { name: "Sway", mechanism: "SWAYSOCK i3-IPC" },
        { name: "Niri", mechanism: "NIRI_SOCKET stream" },
        { name: "wlroots", mechanism: "foreign_toplevel_v1" },
      ],
    },
    architecture: {
      heading: "Four-tier hybrid engine",
      docsLinkLabel: "Architecture docs",
      tiers: [
        {
          tier: "L0",
          name: "Rule router",
          latency: "< 1 ms",
          runtime: "Local sync",
          description: "Syntax pass-through & password bypass.",
          accent: "#3b76f6",
        },
        {
          tier: "L1",
          name: "Hybrid fusion",
          latency: "< 15 ms",
          runtime: "Local sync",
          description: "librime, rime-ice, N-gram & mixed split.",
          accent: "#6366f1",
        },
        {
          tier: "L2",
          name: "Local rerank",
          latency: "20-35 ms",
          runtime: "Local async",
          description: "Managed llama-server (Qwen3) or Ollama.",
          accent: "#8b5cf6",
        },
        {
          tier: "L3",
          name: "Semantic check",
          latency: "Idle pause",
          runtime: "Cloud opt-in",
          description: "Sliding-window guard with budget caps.",
          accent: "#10b981",
        },
      ],
    },
    privacyCockpit: {
      headingLine1: "Offline first.",
      headingLine2: "Private by design.",
      capsuleLabel: "Privacy bypass",
      capsuleDetail: "Zero buffer · Zero LLM",
      points: [
        {
          title: "Native Password & PIN bypass",
          detail: "Hard L0 pass-through with zero buffering.",
        },
        {
          title: "Terminal & secret isolation",
          detail: "Blocks terminals, password managers, and secrets.",
        },
        {
          title: "Zero WebKit in core",
          detail: "Headless CLI core; install zeta-gui on demand.",
        },
        {
          title: "Zero-plaintext telemetry",
          detail: "Latency percentiles only, with daily cost caps.",
        },
      ],
    },
    install: {
      heading: "Start in two minutes",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      releasesLinkLabel: "Latest release on GitHub",
      tabs: [
        {
          id: "quick",
          label: "Quick install",
          summary:
            "Downloads prebuilt x86_64 binaries with SHA-256 verification, pulls Chinese dictionaries, and enables systemd user services.",
          code: `curl -fsSL https://zetatype.com/install.sh | bash`,
          note: "Installs to ~/.local (no root). Flags via `| bash -s --`: --core-only (no WebKit GUI), --install-deps, --mirror <url>, --prefix /usr/local, --uninstall.",
        },
        {
          id: "nightly",
          label: "Nightly",
          summary:
            "Daily prebuilt prerelease from main (08:00 CST) with the latest features and fixes.",
          code: `curl -fsSL https://zetatype.com/install-nightly.sh | bash`,
          note: "Supports all install.sh flags (e.g. --core-only, --mirror <url>). Switch back to stable anytime by re-running the Quick install command.",
        },
        {
          id: "tarball",
          label: "Linux tarball",
          summary: "Manual install from GitHub Releases prebuilt x86_64 archives (~/.local).",
          code: `# 1. Core IME (pass --prefix /usr/local for system-wide)
tar -xzf zeta-${RELEASE_TAG}-linux-x86_64.tar.gz
cd zeta-${RELEASE_TAG}-linux-x86_64
./install.sh

# 2. Optional: Desktop Control Center GUI
tar -xzf zeta-gui-${RELEASE_TAG}-linux-x86_64.tar.gz
cd zeta-gui-${RELEASE_TAG}-linux-x86_64
./install.sh`,
          note: "Runtime deps: librime, libxkbcommon, wayland, cairo, pango (plus webkit2gtk-4.1 & gtk3 for zeta-gui).",
        },
        {
          id: "arch",
          label: "Arch Linux",
          summary: "Build split pacman packages from packaging/arch.",
          code: `git clone https://github.com/lxbme/Zeta.git
cd Zeta/packaging/arch

# Prebuilt GitHub Release binaries (x86_64)
makepkg -p PKGBUILD-bin -si

# Or compile from source (x86_64 / aarch64)
makepkg -si`,
          note: "Builds clean split packages zeta-ime and zeta-ime-gui.",
        },
        {
          id: "llm",
          label: "Local AI (optional)",
          summary: "Enable offline L2 reranking with managed llama-server + Qwen3 1.7B.",
          code: `zeta-cli models install-runtime
zeta-cli models download qwen3-1.7b-q4
zeta-cli models use managed --target qwen3-1.7b-q4 --persist

zeta-cli doctor`,
          note: "Or open zeta-gui to configure local models and capsule themes in the 3-step wizard. You can also pass --with-llm to install.sh.",
        },
      ],
      compatHeading: "Compatibility",
      compatRows: [
        {
          platform: "Hyprland, Sway, Niri",
          status: "full",
          statusLabel: "Full",
          notes: "Native IPC window tracking + zwp_input_method_v2",
        },
        {
          platform: "Other wlroots compositors",
          status: "full",
          statusLabel: "Supported",
          notes: "zwlr_foreign_toplevel_manager_v1 fallback",
        },
        {
          platform: "KDE Plasma / GNOME Wayland",
          status: "experimental",
          statusLabel: "Experimental",
          notes: "Depends on compositor input-method v2 coverage",
        },
        {
          platform: "Windows (TSF)",
          status: "planned",
          statusLabel: "Planned",
          notes: "Windows CI covers the Rust core and named pipe IPC.",
        },
        {
          platform: "macOS (InputMethodKit)",
          status: "planned",
          statusLabel: "Planned",
          notes: "ARM64 builds and tests will come before native input.",
        },
        {
          platform: "X11 / XWayland-only",
          status: "unsupported",
          statusLabel: "Unsupported",
          notes: "Pure native Wayland architecture",
        },
      ],
      roadmapHeading: "Roadmap",
      roadmapPhases: [
        {
          phase: "Phase 1-2",
          status: "done",
          statusLabel: "Shipped",
          title: "Cross-platform Rust core",
          detail: "librime, stream_replace, L2/L3 pipeline & privacy guards.",
        },
        {
          phase: "Phase 3.1–3.3",
          status: "done",
          statusLabel: "Shipped",
          title: "Linux Wayland release",
          detail: "Pure Rust frontend, 5 themes, Waybar tray & zeta-gui.",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "Next",
          title: "Native Windows input",
          detail: "Build a TSF input method with a Direct2D candidate panel.",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "In parallel",
          title: "macOS CI",
          detail: "Add ARM64 builds and automated tests to GitHub Actions.",
        },
        {
          phase: "Phase 4",
          status: "planned",
          statusLabel: "Planned",
          title: "Native macOS input",
          detail: "Once Windows input is stable, reuse the Rust core in a Swift InputMethodKit frontend.",
        },
      ],
    },
    footer: {
      tagline: "Offline-first bilingual IME for developers.",
      colProject: "Project",
      colDocs: "Docs",
      colCommunity: "Community",
      licenseNote: "MIT License",
      acknowledgments: "librime · rime-ice · wanxiang · llama.cpp · Tauri",
    },
  },
  zh: {
    meta: {
      title: "Zeta 输入法 — Linux Wayland 上的离线中英混输",
      description:
        "Zeta 是为开发者打造的开源中英双语输入法，支持 Linux Wayland。写代码时直接输入英文，写中文注释时输入拼音、按空格即可转换。无需切换输入模式，离线也能用。",
      switchLocaleHref: "/",
      switchLocaleLabel: "English",
    },
    nav: {
      moments: "日常语境",
      capsule: "悬浮胶囊",
      architecture: "混合架构",
      privacy: "隐私与控制",
      install: "安装",
      github: "GitHub",
      downloadCta: `下载 ${RELEASE_TAG}`,
      themeToggleLabel: "切换浅色或深色主题",
    },
    hero: {
      tagline: "代码与中文，如纸面般顺滑。",
      subtitle:
        "纯 Rust 原生 Wayland 输入法。英文低于 1 ms 直通，按下空格，中文原地浮现。",
      primaryCta: `安装 ${RELEASE_TAG}`,
      secondaryCta: "GitHub",
      scenarios: [
        {
          id: "comment",
          label: "代码注释",
          docTitle: "engine.rs",
          modeTag: "双语注释",
          contextLines: [
            { kind: "code", text: "pub fn process_span(buf: &str) {" },
            { kind: "code", text: '  println!("aaa");' },
          ],
          linePrefix: "  // ",
          rawInput: "dayin aaa de zhi",
          committedText: "打印 aaa 的值",
          homophones: ["打印 aaa 的值", "打印 aaa 德智", "大印 aaa 的值"],
          altPreview: "打印 aaa 德智",
          triggerKey: "Space",
          latencyTag: "L1 · 1.1 ms",
        },
        {
          id: "chat",
          label: "聊天代码",
          docTitle: "技术讨论",
          modeTag: "行内代码保护",
          contextLines: [
            { kind: "muted", text: "回复：标准输出缓冲问题已定位" },
          ],
          linePrefix: "",
          rawInput: 'yong print("aaa") shuchu',
          committedText: '用 print("aaa") 输出',
          homophones: [
            '用 print("aaa") 输出',
            '用 print("aaa") 书橱',
            '永 print("aaa") 输出',
          ],
          altPreview: '用 print("aaa") 书橱',
          triggerKey: "Space",
          latencyTag: "L1 · 1.4 ms",
        },
        {
          id: "mixed",
          label: "无空格混输",
          docTitle: "Release Notes",
          modeTag: "中英混合切分",
          contextLines: [{ kind: "muted", text: `## ${RELEASE_TAG} 变更记录` }],
          linePrefix: "- ",
          rawInput: "xiufule zhege bug shangchuandaoGithub",
          committedText: "修复了这个 bug 上传到 Github",
          homophones: [
            "修复了这个 bug 上传到 Github",
            "修复了这个 bug 上传到 GitHub",
          ],
          altPreview: "上传到 GitHub",
          triggerKey: "Space",
          latencyTag: "L1 · 2.1 ms",
        },
        {
          id: "terminal",
          label: "终端直通",
          docTitle: "ghostty",
          modeTag: "L0 原样直通",
          contextLines: [{ kind: "code", text: "~/Projects/Zeta (main)" }],
          linePrefix: "$ ",
          rawInput: 'git commit -m "fix parser"',
          committedText: 'git commit -m "fix parser"',
          homophones: ['git commit -m "fix parser"'],
          altPreview: "",
          triggerKey: "Enter",
          latencyTag: "L0 · 0.3 ms",
          passthrough: true,
        },
      ],
    },
    moments: {
      heading: "安静理解你正在写的每一行",
      items: [
        {
          context: "终端与代码",
          typed: 'git commit -m "fix bug"',
          output: 'git commit -m "fix bug"',
          note: "L0 <1 ms 直通",
        },
        {
          context: "代码注释",
          typed: "// dayin aaa de zhi",
          output: "// 打印 aaa 的值",
          note: "保留热词 aaa",
        },
        {
          context: "聊天夹杂代码",
          typed: 'yong print("aaa") shuchu',
          output: '用 print("aaa") 输出',
          note: '保护 print("aaa")',
        },
        {
          context: "无空格混输",
          typed: "shangchuandaoGithub",
          output: "上传到 Github",
          note: "保留大小写与间距",
        },
      ],
    },
    capsule: {
      heading: "轻巧贴近光标的原生悬浮胶囊",
      compositorList: [
        { name: "Hyprland", mechanism: "原生 Socket IPC" },
        { name: "Sway", mechanism: "SWAYSOCK i3-IPC" },
        { name: "Niri", mechanism: "NIRI_SOCKET 事件流" },
        { name: "wlroots", mechanism: "foreign_toplevel_v1" },
      ],
    },
    architecture: {
      heading: "四级分层混合引擎",
      docsLinkLabel: "阅读架构文档",
      tiers: [
        {
          tier: "L0",
          name: "规则路由",
          latency: "< 1 ms",
          runtime: "本地同步",
          description: "代码语法直通与密码框硬隔离。",
          accent: "#3b76f6",
        },
        {
          tier: "L1",
          name: "混合融合",
          latency: "< 15 ms",
          runtime: "本地同步",
          description: "librime 雾凇拼音、N-gram 与中英混分。",
          accent: "#6366f1",
        },
        {
          tier: "L2",
          name: "本地重排",
          latency: "20-35 ms",
          runtime: "本地异步",
          description: "托管 llama-server (Qwen3) 或 Ollama。",
          accent: "#8b5cf6",
        },
        {
          tier: "L3",
          name: "语义校验",
          latency: "停顿触发",
          runtime: "云端可选",
          description: "滑动窗口防幻觉护栏与费用熔断。",
          accent: "#10b981",
        },
      ],
    },
    privacyCockpit: {
      headingLine1: "纯离线优先，",
      headingLine2: "不打扰也更安心",
      capsuleLabel: "隐私直通",
      capsuleDetail: "零缓冲 · 零模型",
      points: [
        {
          title: "原生密码框硬件直通",
          detail: "遵循 Wayland 密码标记，零缓冲零外发。",
        },
        {
          title: "终端与密钥本地隔离",
          detail: "屏蔽终端与密码管理器，拦截密钥与凭据。",
        },
        {
          title: "核心零 WebKit 依赖",
          detail: "纯 CLI 即可运行，控制中心按需安装。",
        },
        {
          title: "零明文遥测与预算上限",
          detail: "仅记本地耗时分位数，触顶自动回退本地。",
        },
      ],
    },
    install: {
      heading: "两分钟开始体验",
      copyLabel: "复制",
      copiedLabel: "已复制",
      releasesLinkLabel: "GitHub 最新稳定版",
      tabs: [
        {
          id: "quick",
          label: "一键安装",
          summary:
            "自动拉取预编译包并校验 SHA-256、初始化配置、下载雾凇拼音词库并启用 systemd 用户服务。",
          code: `curl -fsSL https://zetatype.com/install.sh | bash`,
          note: "默认装入 ~/.local（免 root），缺少 WebKit 时自动仅装核心。可用 `| bash -s --` 传入 --core-only、--install-deps、--mirror <地址>、--prefix /usr/local 或 --uninstall。",
        },
        {
          id: "nightly",
          label: "Nightly 每日构建",
          summary:
            "每天北京时间早 8 点基于 main 自动构建的预发布版，第一时间体验最新特性与修复。",
          code: `curl -fsSL https://zetatype.com/install-nightly.sh | bash`,
          note: "同样支持所有 install.sh 参数（如 --core-only、--mirror <地址>）。随时重跑「一键安装」即可无缝切回稳定版。",
        },
        {
          id: "tarball",
          label: "Linux 预编译包",
          summary: "从 GitHub Releases 手动下载 x86_64 压缩包，默认装入 ~/.local。",
          code: `# 1. 安装核心输入法（传入 --prefix /usr/local 可全局安装）
tar -xzf zeta-${RELEASE_TAG}-linux-x86_64.tar.gz
cd zeta-${RELEASE_TAG}-linux-x86_64
./install.sh

# 2. 可选：安装桌面控制中心 GUI
tar -xzf zeta-gui-${RELEASE_TAG}-linux-x86_64.tar.gz
cd zeta-gui-${RELEASE_TAG}-linux-x86_64
./install.sh`,
          note: "运行依赖：librime、libxkbcommon、wayland、cairo、pango（zeta-gui 另需 webkit2gtk-4.1 与 gtk3）。",
        },
        {
          id: "arch",
          label: "Arch Linux",
          summary: "使用仓库内置拆包 PKGBUILD 构建安装。",
          code: `git clone https://github.com/lxbme/Zeta.git
cd Zeta/packaging/arch

# 直接打包 GitHub Releases 预编译二进制（x86_64）
makepkg -p PKGBUILD-bin -si

# 或从源码编译（x86_64 / aarch64）
makepkg -si`,
          note: "生成 zeta-ime 与 zeta-ime-gui 两个独立 pacman 包。",
        },
        {
          id: "llm",
          label: "本地 AI（可选）",
          summary: "按需启用托管 llama-server + Qwen3 1.7B 离线重排。",
          code: `zeta-cli models install-runtime
zeta-cli models download qwen3-1.7b-q4
zeta-cli models use managed --target qwen3-1.7b-q4 --persist

zeta-cli doctor`,
          note: "也可直接打开 zeta-gui 用 3 步向导配置本地模型与悬浮胶囊主题，或在安装时传入 --with-llm。",
        },
      ],
      compatHeading: "平台支持",
      compatRows: [
        {
          platform: "Hyprland、Sway、Niri",
          status: "full",
          statusLabel: "完整支持",
          notes: "原生 IPC 窗口追踪 + zwp_input_method_v2",
        },
        {
          platform: "其他 wlroots 合成器",
          status: "full",
          statusLabel: "支持",
          notes: "自动回退至 zwlr_foreign_toplevel_manager_v1",
        },
        {
          platform: "KDE Plasma / GNOME Wayland",
          status: "experimental",
          statusLabel: "实验性",
          notes: "依赖合成器对输入法协议支持度",
        },
        {
          platform: "Windows (TSF)",
          status: "planned",
          statusLabel: "规划中",
          notes: "Rust 核心与命名管道通信已通过 Windows CI 验证。",
        },
        {
          platform: "macOS (InputMethodKit)",
          status: "planned",
          statusLabel: "规划中",
          notes: "先接入 ARM64 构建与测试，再开发原生输入法。",
        },
        {
          platform: "X11 / 纯 XWayland 应用",
          status: "unsupported",
          statusLabel: "不支持",
          notes: "纯原生 Wayland 架构",
        },
      ],
      roadmapHeading: "路线图",
      roadmapPhases: [
        {
          phase: "Phase 1-2",
          status: "done",
          statusLabel: "已完成",
          title: "跨平台 Rust 核心引擎",
          detail: "librime、流式替换、L2/L3 与隐私护栏。",
        },
        {
          phase: "Phase 3.1–3.3",
          status: "done",
          statusLabel: "已完成",
          title: "Linux Wayland 产品化",
          detail: "纯 Rust 前端、5 套胶囊主题、Waybar 托盘与 zeta-gui。",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "下一阶段",
          title: "Windows 原生输入法",
          detail: "接入 Windows TSF，用 Direct2D 绘制候选窗。",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "同步推进",
          title: "macOS CI",
          detail: "在 GitHub Actions 中加入 macOS ARM64 构建与自动化测试。",
        },
        {
          phase: "Phase 4",
          status: "planned",
          statusLabel: "后续规划",
          title: "macOS 原生输入法",
          detail: "待 Windows 端输入稳定后，复用 Rust 核心，用 Swift 接入 InputMethodKit。",
        },
      ],
    },
    footer: {
      tagline: "面向开发者的离线优先中英双语输入法。",
      colProject: "项目",
      colDocs: "文档",
      colCommunity: "社区",
      licenseNote: "MIT 开源协议",
      acknowledgments: "librime · rime-ice · wanxiang · llama.cpp · Tauri",
    },
  },
};
