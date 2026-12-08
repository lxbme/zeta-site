export type Locale = "en" | "zh";

export interface ScenarioDemo {
  id: string;
  label: string;
  windowTitle: string;
  contextTag: string;
  engineBadge: string;
  prefixLines: string[];
  linePrefix: string;
  rawInput: string;
  committedText: string;
  homophones: string[];
  undoText: string;
  explanation: string;
  triggerKey: string;
}

export interface ComparisonRow {
  context: string;
  typed: string;
  output: string;
  handling: string;
}

export interface PipelineTier {
  tier: string;
  name: string;
  latency: string;
  runtime: string;
  description: string;
  offline: string;
}

export interface PrivacyRule {
  title: string;
  detail: string;
  proof: string;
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
    langAttr: string;
    switchLocaleHref: string;
    switchLocaleLabel: string;
  };
  nav: {
    howItWorks: string;
    wayland: string;
    architecture: string;
    privacy: string;
    install: string;
    github: string;
    downloadCta: string;
    themeToggleLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    releaseNote: string;
    workbench: {
      replayLabel: string;
      commitLabel: string;
      undoLabel: string;
      tabHint: string;
      undoHint: string;
      statusTyping: string;
      statusCommitted: string;
      statusReverted: string;
      scenarios: ScenarioDemo[];
    };
  };
  ledger: {
    heading: string;
    lead: string;
    colContext: string;
    colTyped: string;
    colOutput: string;
    colHandling: string;
    rows: ComparisonRow[];
    recoveryHeading: string;
    recoveryItems: { keys: string[]; action: string }[];
  };
  wayland: {
    heading: string;
    lead: string;
    compositorsTitle: string;
    compositorsBody: string;
    compositorList: { name: string; mechanism: string }[];
    capsuleTitle: string;
    capsuleBody: string;
    themeCliLabel: string;
    capsuleSampleLabel: string;
    capsuleCandidates: string[];
    capsulePromptHint: string;
    screenshotCaption: string;
  };
  architecture: {
    heading: string;
    lead: string;
    diagramCaption: string;
    tiers: PipelineTier[];
    docsLinkLabel: string;
  };
  privacy: {
    heading: string;
    lead: string;
    offlineStatement: string;
    rules: PrivacyRule[];
  };
  controlCenter: {
    heading: string;
    lead: string;
    points: string[];
    caption: string;
  };
  install: {
    heading: string;
    lead: string;
    copyLabel: string;
    copiedLabel: string;
    tabs: InstallTab[];
    releasesLinkLabel: string;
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
      title: "Zeta — Bilingual Chinese & English IME for Developers",
      description:
        "Stop switching input methods. Zeta is an offline-first, Rust-native Linux Wayland IME with English-default stream-and-replace for code, comments, terminals, and chat.",
      langAttr: "en",
      switchLocaleHref: "/zh/",
      switchLocaleLabel: "简体中文",
    },
    nav: {
      howItWorks: "How it works",
      wayland: "Wayland & UI",
      architecture: "Architecture",
      privacy: "Privacy",
      install: "Install",
      github: "GitHub",
      downloadCta: "Install v0.1.0",
      themeToggleLabel: "Switch color theme",
    },
    hero: {
      title:
        "Stop switching languages. Write code, comments, and Chinese in one continuous flow.",
      subtitle:
        "An offline-first bilingual input method written in Rust for Linux Wayland. Every keystroke lands as native English under 1 ms; Chinese and mixed phrases convert in-place when you hit Space.",
      primaryCta: "Install v0.1.0",
      secondaryCta: "View on GitHub",
      releaseNote:
        "MIT licensed, zero Fcitx5 or IBus dependency, works out of the box on Hyprland, Sway, and Niri.",
      workbench: {
        replayLabel: "Replay",
        commitLabel: "Press Space",
        undoLabel: "Undo & flip",
        tabHint: "Cycle homophones",
        undoHint: "Revert to raw ASCII",
        statusTyping: "Streaming raw English at <1 ms",
        statusCommitted: "Converted in-place via stream_replace",
        statusReverted: "Reverted to ASCII and recorded gentle bias",
        scenarios: [
          {
            id: "comment",
            label: "Code comment",
            windowTitle: "engine.rs",
            contextTag: "CommentBilingual",
            engineBadge: "L1 hotword kept: aaa",
            prefixLines: [
              "pub fn process_span(buf: &str) {",
              '  println!("aaa");',
            ],
            linePrefix: "  // ",
            rawInput: "dayin aaa de zhi",
            committedText: "打印 aaa 的值",
            homophones: ["打印 aaa 的值", "打印 aaa 德智", "大印 aaa 的值"],
            undoText: "dayin aaa de zhi",
            explanation:
              "Detects // automatically, switches to bilingual comments, and preserves variable aaa from recent session hotwords.",
            triggerKey: "Space",
          },
          {
            id: "chat",
            label: "Inline-code chat",
            windowTitle: "Element / Slack",
            contextTag: "ChatMixed",
            engineBadge: "Inline-expr protected",
            prefixLines: ["Thread: debugging Rust stdout buffering"],
            linePrefix: "> ",
            rawInput: 'yong print("aaa") shuchu',
            committedText: '用 print("aaa") 输出',
            homophones: [
              '用 print("aaa") 输出',
              '用 print("aaa") 书橱',
              '永 print("aaa") 输出',
            ],
            undoText: 'yong print("aaa") shuchu',
            explanation:
              'Inline expression guard protects print("aaa") from full-width punctuation while replacing surrounding Chinese naturally.',
            triggerKey: "Space",
          },
          {
            id: "mixed",
            label: "Unspaced mixed",
            windowTitle: "notes.md",
            contextTag: "MarkdownMixed",
            engineBadge: "L1 mixed splitter",
            prefixLines: ["## Release checklist"],
            linePrefix: "- ",
            rawInput: "xiufule zhege bug shangchuandaoGithub",
            committedText: "修复了这个 bug 上传到 Github",
            homophones: [
              "修复了这个 bug 上传到 Github",
              "修复了这格 bug 上传到 Github",
              "修服了这个 bug 上传到 Github",
            ],
            undoText: "xiufule zhege bug shangchuandaoGithub",
            explanation:
              "Splits unspaced Pinyin and English words, keeps original capitalization on Github, and inserts clean CJK-Latin spacing.",
            triggerKey: "Space",
          },
          {
            id: "terminal",
            label: "Terminal",
            windowTitle: "ghostty",
            contextTag: "TerminalPassThrough",
            engineBadge: "L0 <1 ms pass-through",
            prefixLines: ["~/Projects/Zeta (main)"],
            linePrefix: "$ ",
            rawInput: 'git commit -m "fix parser"',
            committedText: 'git commit -m "fix parser"',
            homophones: ['git commit -m "fix parser"'],
            undoText: 'git commit -m "fix parser"',
            explanation:
              "Recognizes terminal windows and shell syntax at L0. Zero buffering, half-width punctuation, and zero cloud calls.",
            triggerKey: "Enter",
          },
        ],
      },
    },
    ledger: {
      heading: "Built around how bilingual developers actually type",
      lead: "Traditional input methods force you to babysit a language toggle hundreds of times a day. Zeta stays in English by default, reads your active window and line syntax, and converts only what should be Chinese.",
      colContext: "Context",
      colTyped: "Continuous keystrokes",
      colOutput: "On-screen result",
      colHandling: "How Zeta handles it",
      rows: [
        {
          context: "Terminal and code",
          typed: 'git commit -m "fix bug"',
          output: 'git commit -m "fix bug"',
          handling:
            "L0 detects terminal and code syntax, passing ASCII through in under 1 ms with half-width punctuation.",
        },
        {
          context: "Code comments",
          typed: "// dayin aaa de zhi",
          output: "// 打印 aaa 的值",
          handling:
            "Enters bilingual comment mode on // and preserves identifier aaa seen earlier in your session.",
        },
        {
          context: "Chat with inline code",
          typed: 'yong print("aaa") shuchu',
          output: '用 print("aaa") 输出',
          handling:
            "Inline-expression state machine shields code tokens and quotes from full-width conversion.",
        },
        {
          context: "Unspaced mixed input",
          typed: "shangchuandaoGithub",
          output: "上传到 Github",
          handling:
            "L1 mixed splitter segments Pinyin and Latin cleanly, preserving casing and CJK spacing.",
        },
      ],
      recoveryHeading: "Instant recovery without breaking flow",
      recoveryItems: [
        {
          keys: ["Tab"],
          action:
            "Open the 9-item homophone capsule right after replacement (press 1-9 to pick, - or = to page).",
        },
        {
          keys: ["Alt", "Backspace"],
          action:
            "Revert the last replacement back to raw ASCII or flip language, storing a gentle 30-minute session bias.",
        },
        {
          keys: ["Alt", "Return"],
          action:
            "Accept an asynchronous L3 semantic suggestion in-place when cloud verification is enabled.",
        },
      ],
    },
    wayland: {
      heading: "Native Linux Wayland, down to the floating capsule",
      lead: "Zeta speaks zwp_input_method_v2 directly in Rust with zero Fcitx5 or IBus bridge. Fractional-scaled Cairo and Pango surfaces keep text sharp on HiDPI displays.",
      compositorsTitle: "Zero-plugin compositor awareness",
      compositorsBody:
        "Zeta tracks the focused window natively across major Wayland compositors, so terminals, editors, and chat apps behave correctly without installing any IDE plugin.",
      compositorList: [
        { name: "Hyprland", mechanism: "Native socket IPC window tracking" },
        { name: "Sway", mechanism: "Native SWAYSOCK i3-IPC events" },
        { name: "Niri", mechanism: "Native NIRI_SOCKET event stream" },
        {
          name: "Other wlroots",
          mechanism: "Automatic fallback via zwlr_foreign_toplevel_manager_v1",
        },
      ],
      capsuleTitle: "Five built-in capsule themes",
      capsuleBody:
        "Pick a preset to preview how the floating capsule looks at 2x fractional scale. Edits to ~/.config/zeta/theme.toml hot-reload within two seconds.",
      themeCliLabel: "Switch from CLI",
      capsuleSampleLabel: "Live capsule preview",
      capsuleCandidates: ["欢迎体验", "欢迎你", "幻影", "寰映"],
      capsulePromptHint: "Click any preset below",
      screenshotCaption:
        "Native Cairo/Pango floating capsule presets and interactive confirmation states.",
    },
    architecture: {
      heading: "Four layers from sub-millisecond pass-through to optional semantic review",
      lead: "Real-time Wayland keystrokes run on a dedicated Input Plane decoupled from configuration, model hosting, and telemetry on the Control Plane.",
      diagramCaption:
        "Input Plane and Control Plane architecture connected over a versioned local IPC protocol.",
      docsLinkLabel: "Read full architecture documentation",
      tiers: [
        {
          tier: "L0",
          name: "Rule router",
          latency: "< 1 ms",
          runtime: "Local sync",
          description:
            "Window and syntax state machine, code and URL pass-through, and hard Password or PIN privacy bypass.",
          offline: "Offline",
        },
        {
          tier: "L1",
          name: "Hybrid fusion",
          latency: "< 15 ms",
          runtime: "Local sync",
          description:
            "librime with rime-ice and wanxiang N-gram, technical English lexicons, mixed splitting, and gentle SQLite memory.",
          offline: "Offline",
        },
        {
          tier: "L2",
          name: "Fast local rerank",
          latency: "20-35 ms",
          runtime: "Local async",
          description:
            "Managed llama-server sidecar (qwen3-1.7b-q4 or 0.6b) or Ollama with instant cancellation on the next keystroke.",
          offline: "Offline",
        },
        {
          tier: "L3",
          name: "Semantic verifier",
          latency: "Idle pause",
          runtime: "Cloud opt-in",
          description:
            "Sliding-window long-context check with strict candidate-pool anti-hallucination guards and daily cost caps.",
          offline: "Opt-in",
        },
      ],
    },
    privacy: {
      heading: "Offline first. Private by architecture.",
      lead: "Zeta runs 100% offline with librime and optional local models. Cloud verification is off by default and strictly opt-in.",
      offlineStatement:
        "No account required. No telemetry server. Your keystrokes stay on localhost.",
      rules: [
        {
          title: "Native Password and PIN hardware bypass",
          detail:
            "Honors Wayland text-input Password and Pin content purposes as a hard L0 pass-through with zero buffering, zero surrounding-text reads, and zero LLM requests.",
          proof: "zwp_text_input content_purpose",
        },
        {
          title: "Per-app cloud deny list",
          detail:
            "Password managers (keepassxc, 1password, bitwarden) and terminals (kitty, alacritty, foot, ghostty, wezterm) never send context to remote endpoints by default.",
          proof: "[llm.privacy].cloud_deny_apps",
        },
        {
          title: "Secret and credential pattern guard",
          detail:
            "Blocks outgoing cloud prompts matching API keys, tokens, or shell credentials such as sk-, ghp_, Bearer, password=, sudo, and SSH keys.",
          proof: "Pre-flight regex filter",
        },
        {
          title: "Zero-plaintext local telemetry",
          detail:
            "Local stats track only latency percentiles, tier routing counts, and token budgets. What you type is never logged.",
          proof: "zeta-cli stats",
        },
        {
          title: "Cloud budget circuit breaker",
          detail:
            "Soft daily limits (default 1,500 requests and $0.50 per day) silently fall back to local L0 and L1 once reached.",
          proof: "Automatic local fallback",
        },
      ],
    },
    controlCenter: {
      heading: "Optional desktop control center, zero WebKit in core",
      lead: "Core zeta-ime ships without WebKit dependencies so minimal setups stay lean. Install zeta-ime-gui only when you want a visual cockpit for onboarding, models, and live theme tuning.",
      points: [
        "Three-step first-run onboarding wizard for dictionaries and local runtimes",
        "Managed llama-server downloads with built-in HuggingFace and hf-mirror.com acceleration",
        "Live Theme Studio, personal lexicon editor, correction memory manager, and 7-point health check",
      ],
      caption:
        "zeta-gui (Tauri v2) showing managed Qwen3 local reranking, cloud budget guardrails, and zero-plaintext latency metrics.",
    },
    install: {
      heading: "Install in two minutes",
      lead: "Split into zeta-ime (core daemon, Wayland frontend, CLI) and zeta-ime-gui (optional Tauri v2 settings app).",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      releasesLinkLabel: "Download release tarballs on GitHub",
      tabs: [
        {
          id: "tarball",
          label: "Linux tarball",
          summary:
            "Prebuilt x86_64 binaries from GitHub Releases. Installs into ~/.local by default.",
          code: `# 1. Install core IME (pass --prefix /usr/local for system-wide)
tar -xzf zeta-v0.1.0-linux-x86_64.tar.gz
cd zeta-v0.1.0-linux-x86_64
./install.sh

# 2. Optional: Desktop Control Center GUI
tar -xzf zeta-gui-v0.1.0-linux-x86_64.tar.gz
cd zeta-gui-v0.1.0-linux-x86_64
./install.sh`,
          note: "Runtime deps: librime, libxkbcommon, wayland, cairo, pango (plus webkit2gtk-4.1 and gtk3 if installing zeta-gui).",
        },
        {
          id: "arch",
          label: "Arch Linux",
          summary:
            "Build split packages locally with the maintained PKGBUILDs in packaging/arch.",
          code: `git clone https://github.com/lxbme/Zeta.git
cd Zeta/packaging/arch

# Fast: package prebuilt GitHub Release binaries (x86_64)
makepkg -p PKGBUILD-bin -si

# Or compile from source (x86_64 / aarch64)
makepkg -si`,
          note: "Installs split packages zeta-ime and zeta-ime-gui cleanly managed by pacman.",
        },
        {
          id: "setup",
          label: "First-run setup",
          summary:
            "Stop fcitx5 or ibus, enable systemd user services, pull dictionaries, and verify health.",
          code: `zeta-cli init
systemctl --user daemon-reload
systemctl --user enable --now zeta-daemon.service zeta-wayland.service

# Pull rime-ice + wanxiang N-gram dictionary
zeta-cli init --fetch-dict
systemctl --user restart zeta-daemon.service

# Optional: local llama-server + Qwen3 1.7B reranker
zeta-cli models install-runtime
zeta-cli models download qwen3-1.7b-q4
zeta-cli models use managed --target qwen3-1.7b-q4 --persist

zeta-cli doctor`,
          note: "You can also run zeta-gui to complete dictionaries and model downloads through the 3-step wizard.",
        },
      ],
      compatHeading: "Platform compatibility",
      compatRows: [
        {
          platform: "Hyprland, Sway, Niri",
          status: "full",
          statusLabel: "Full support",
          notes: "Native IPC window tracking and zwp_input_method_v2",
        },
        {
          platform: "Other wlroots compositors",
          status: "full",
          statusLabel: "Supported",
          notes: "Automatic zwlr_foreign_toplevel_manager_v1 fallback",
        },
        {
          platform: "KDE Plasma / GNOME Wayland",
          status: "experimental",
          statusLabel: "Experimental",
          notes: "Depends on compositor input-method v2 coverage",
        },
        {
          platform: "Windows (TSF) / macOS (IMKit)",
          status: "planned",
          statusLabel: "In roadmap",
          notes:
            "Core daemon and Named Pipe IPC already CI-tested on Windows; native shells next",
        },
        {
          platform: "X11 / XWayland-only apps",
          status: "unsupported",
          statusLabel: "Not supported",
          notes: "Designed as pure native Wayland",
        },
      ],
      roadmapHeading: "Roadmap",
      roadmapPhases: [
        {
          phase: "Phase 1-2",
          status: "done",
          statusLabel: "Shipped",
          title: "Cross-platform Rust core",
          detail:
            "librime, rime-ice, wanxiang N-gram, stream_replace, L2/L3 pipeline, privacy guards, and 56-case regression suite.",
        },
        {
          phase: "Phase 3",
          status: "done",
          statusLabel: "Shipped",
          title: "Linux Wayland productization",
          detail:
            "Pure Rust zeta-wayland frontend, 5 capsule themes, Waybar SNI tray, managed llama-server, and Tauri v2 control center.",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "Next",
          title: "Native Windows TSF shell",
          detail:
            "Direct2D floating capsule backed by the existing Windows-verified core daemon and Named Pipe IPC.",
        },
        {
          phase: "Phase 4",
          status: "planned",
          statusLabel: "Planned",
          title: "Native macOS InputMethodKit",
          detail:
            "Native macOS input shell sharing the same Rust core engine and configuration format.",
        },
      ],
    },
    footer: {
      tagline:
        "Offline-first bilingual Chinese and English input method for developers.",
      colProject: "Project",
      colDocs: "Documentation",
      colCommunity: "Community",
      licenseNote: "Released under the MIT License.",
      acknowledgments:
        "Built with librime, rime-ice, wanxiang, llama.cpp, and Tauri.",
    },
  },
  zh: {
    meta: {
      title: "Zeta — 面向开发者的中英无感流式输入法",
      description:
        "告别反复切输入法。Zeta 是面向开发者的离线优先 Rust / Wayland 中英双语自动切换输入法，英文直通上屏，中文原地无感替换。",
      langAttr: "zh-CN",
      switchLocaleHref: "/",
      switchLocaleLabel: "English",
    },
    nav: {
      howItWorks: "工作原理",
      wayland: "Wayland 与界面",
      architecture: "四级架构",
      privacy: "隐私保护",
      install: "安装",
      github: "GitHub",
      downloadCta: "安装 v0.1.0",
      themeToggleLabel: "切换明暗主题",
    },
    hero: {
      title: "告别反复切输入法。写代码、写注释、聊技术，一口气连续输入。",
      subtitle:
        "面向开发者的离线优先中英双语输入法，纯 Rust 原生支持 Linux Wayland。按键默认以英文低于 1 ms 直通上屏，按下空格时中文与混排片段自动原地无感替换。",
      primaryCta: "安装 v0.1.0",
      secondaryCta: "查看 GitHub",
      releaseNote:
        "MIT 开源协议，无需 Fcitx5 或 IBus，开箱支持 Hyprland、Sway 与 Niri。",
      workbench: {
        replayLabel: "重播输入",
        commitLabel: "按 Space 替换",
        undoLabel: "撤回并翻转",
        tabHint: "切换同音候选",
        undoHint: "还原原始英文",
        statusTyping: "英文直通流式输入中（<1 ms）",
        statusCommitted: "已通过 stream_replace 原地替换",
        statusReverted: "已还原为原始 ASCII 并记录温和偏好",
        scenarios: [
          {
            id: "comment",
            label: "代码注释",
            windowTitle: "engine.rs",
            contextTag: "双语注释模式",
            engineBadge: "L1 热词保留：aaa",
            prefixLines: [
              "pub fn process_span(buf: &str) {",
              '  println!("aaa");',
            ],
            linePrefix: "  // ",
            rawInput: "dayin aaa de zhi",
            committedText: "打印 aaa 的值",
            homophones: ["打印 aaa 的值", "打印 aaa 德智", "大印 aaa 的值"],
            undoText: "dayin aaa de zhi",
            explanation:
              "检测到 // 自动切入双语注释，并从前文会话热词中保留变量名 aaa，不误转成中文。",
            triggerKey: "Space",
          },
          {
            id: "chat",
            label: "聊天夹杂代码",
            windowTitle: "Element / Slack",
            contextTag: "行内代码保护",
            engineBadge: "行内表达式护栏",
            prefixLines: ["讨论：排查 Rust 标准输出缓冲问题"],
            linePrefix: "> ",
            rawInput: 'yong print("aaa") shuchu',
            committedText: '用 print("aaa") 输出',
            homophones: [
              '用 print("aaa") 输出',
              '用 print("aaa") 书橱',
              '永 print("aaa") 输出',
            ],
            undoText: 'yong print("aaa") shuchu',
            explanation:
              '行内表达式状态机保护 print("aaa") 不被转成全角括号或引号，前后中文自然上屏。',
            triggerKey: "Space",
          },
          {
            id: "mixed",
            label: "无空格混输",
            windowTitle: "notes.md",
            contextTag: "中英混合切分",
            engineBadge: "L1 混分 + 大小写保留",
            prefixLines: ["## 发布检查清单"],
            linePrefix: "- ",
            rawInput: "xiufule zhege bug shangchuandaoGithub",
            committedText: "修复了这个 bug 上传到 Github",
            homophones: [
              "修复了这个 bug 上传到 Github",
              "修复了这格 bug 上传到 Github",
              "修服了这个 bug 上传到 Github",
            ],
            undoText: "xiufule zhege bug shangchuandaoGithub",
            explanation:
              "无需手动敲空格分隔中英文，自动保留 Github 大小写并按需补全中英盘古间距。",
            triggerKey: "Space",
          },
          {
            id: "terminal",
            label: "终端直通",
            windowTitle: "ghostty",
            contextTag: "终端硬直通",
            engineBadge: "L0 <1 ms 原样直通",
            prefixLines: ["~/Projects/Zeta (main)"],
            linePrefix: "$ ",
            rawInput: 'git commit -m "fix parser"',
            committedText: 'git commit -m "fix parser"',
            homophones: ['git commit -m "fix parser"'],
            undoText: 'git commit -m "fix parser"',
            explanation:
              "L0 规则层识别终端窗口与命令语法，低于 1 ms 原样直通、保持半角标点且绝不发往云端。",
            triggerKey: "Enter",
          },
        ],
      },
    },
    ledger: {
      heading: "围绕双语开发者的真实敲击习惯重构输入体验",
      lead: "传统输入法迫使你在终端命令、标识符、中文注释与聊天之间每天切换上百次状态。Zeta 默认保持原生英文直通，结合活动窗口与行内语法，只在需要时原地替换中文。",
      colContext: "使用场景",
      colTyped: "直接连续敲击（不切输入法）",
      colOutput: "最终上屏结果",
      colHandling: "Zeta 的处理方式",
      rows: [
        {
          context: "终端与代码逻辑",
          typed: 'git commit -m "fix bug"',
          output: 'git commit -m "fix bug"',
          handling: "L0 识别终端与代码语法，低于 1 ms 原样直通并保持半角标点。",
        },
        {
          context: "代码注释",
          typed: "// dayin aaa de zhi",
          output: "// 打印 aaa 的值",
          handling: "检测到 // 自动切入双语注释，并从会话热词中保留变量 aaa。",
        },
        {
          context: "聊天夹杂行内代码",
          typed: 'yong print("aaa") shuchu',
          output: '用 print("aaa") 输出',
          handling: "行内表达式状态机保护代码与引号不被误转成全角字符。",
        },
        {
          context: "无空格中英混输",
          typed: "shangchuandaoGithub",
          output: "上传到 Github",
          handling: "L1 混合切分自动识别中英边界，保留原始大小写并添加优雅间距。",
        },
      ],
      recoveryHeading: "写错或误判时，单键即刻纠偏",
      recoveryItems: [
        {
          keys: ["Tab"],
          action:
            "替换后原地呼出 9 项同音候选胶囊（按 1-9 选词，- 或 = 翻页）。",
        },
        {
          keys: ["Alt", "Backspace"],
          action:
            "将刚替换的文本还原为原始英文或翻转语言，并写入温和的 30 分钟会话偏好。",
        },
        {
          keys: ["Alt", "Return"],
          action: "开启 L3 云端语义校验时，一键原地采纳长句纠错建议。",
        },
      ],
    },
    wayland: {
      heading: "纯 Rust 原生 Wayland 输入法，连悬浮胶囊也自己画",
      lead: "zeta-wayland 直接实现 zwp_input_method_v2 协议，彻底脱离 Fcitx5 与 IBus 桥接层。基于 Cairo / Pango 分数缩放渲染，高分屏下字形边缘同样锐利。",
      compositorsTitle: "零插件多合成器上下文感知",
      compositorsBody:
        "原生监听主流 Wayland 合成器的活动窗口事件，跨终端、编辑器、浏览器与聊天软件自动切换策略，无需给每个 IDE 装插件。",
      compositorList: [
        { name: "Hyprland", mechanism: "原生 Socket IPC 实时窗口追踪" },
        { name: "Sway", mechanism: "原生 SWAYSOCK i3-IPC 事件监听" },
        { name: "Niri", mechanism: "原生 NIRI_SOCKET 事件流订阅" },
        {
          name: "其他 wlroots 合成器",
          mechanism: "自动回退至 zwlr_foreign_toplevel_manager_v1",
        },
      ],
      capsuleTitle: "内置 5 套悬浮胶囊主题",
      capsuleBody:
        "点击下方预设实时预览不同配色的胶囊效果。修改 ~/.config/zeta/theme.toml 后约 2 秒自动热重载生效。",
      themeCliLabel: "CLI 一键切换",
      capsuleSampleLabel: "胶囊配色实时预览",
      capsuleCandidates: ["欢迎体验", "欢迎你", "幻影", "寰映"],
      capsulePromptHint: "点击切换预设配色",
      screenshotCaption:
        "原生 Cairo/Pango 分数缩放悬浮胶囊主题与交互提示状态。",
    },
    architecture: {
      heading: "从亚毫秒直通到可选语义校验的四级分层引擎",
      lead: "Zeta 将实时 Wayland 按键处理（输入面 Input Plane）与配置热重载、模型托管及零明文观测（控制面 Control Plane）彻底解耦，由单一跨平台守护进程驱动。",
      diagramCaption:
        "输入面与控制面双平面架构图，通过版本化本地 IPC 协议协同工作。",
      docsLinkLabel: "阅读完整架构文档",
      tiers: [
        {
          tier: "L0",
          name: "规则路由",
          latency: "< 1 ms",
          runtime: "本地同步",
          description:
            "窗口与语法状态机、代码与 URL 原样直通，以及密码框硬件级隔离。",
          offline: "纯离线",
        },
        {
          tier: "L1",
          name: "混合融合",
          latency: "< 15 ms",
          runtime: "本地同步",
          description:
            "librime（雾凇拼音 + 万象 N-gram）、技术英文词表、中英混分与温和 SQLite 记忆。",
          offline: "纯离线",
        },
        {
          tier: "L2",
          name: "本地快速重排",
          latency: "20-35 ms",
          runtime: "本地异步",
          description:
            "内置托管 llama-server（qwen3-1.7b-q4 / 0.6b）或 Ollama 重排，新按键即时取消在途请求。",
          offline: "纯离线",
        },
        {
          tier: "L3",
          name: "云端语义校验",
          latency: "停顿触发",
          runtime: "按需开启",
          description:
            "滑动窗口长句语境校验，带严格候选池防幻觉护栏与每日费用软上限。",
          offline: "可选",
        },
      ],
    },
    privacy: {
      heading: "离线优先，从架构层面守住隐私边界",
      lead: "Zeta 支持 100% 纯离线流畅使用。云端语义校验默认关闭，仅在用户主动配置 API 后启用。",
      offlineStatement: "无需注册账号，不连接任何遥测服务器，输入内容留在本地。",
      rules: [
        {
          title: "原生密码框硬件级直通",
          detail:
            "监听 Wayland text-input 的 Password 与 Pin 输入类型，触发 L0 硬直通——不缓存按键、不读取周边文本、不发起任何本地或云端模型请求。",
          proof: "zwp_text_input content_purpose",
        },
        {
          title: "敏感应用云端黑名单",
          detail:
            "密码管理器（keepassxc、1password、bitwarden）与终端（kitty、alacritty、foot、ghostty、wezterm）默认禁止向任何远程模型发送上下文。",
          proof: "[llm.privacy].cloud_deny_apps",
        },
        {
          title: "密钥与凭据正则拦截",
          detail:
            "发往云端前自动拦截包含 sk-、ghp_、Bearer、password=、sudo 以及 SSH 私钥特征的内容，防止敏感信息离开本机。",
          proof: "发包前正则护栏",
        },
        {
          title: "零明文本地遥测",
          detail:
            "本地统计仅记录耗时 P50/P99、路由分层占比与 Token 预算消耗，绝不保存任何输入明文。",
          proof: "zeta-cli stats",
        },
        {
          title: "云端费用熔断保护",
          detail:
            "内置每日请求数与美元预算软上限（默认 1500 次/天、$0.50/天），触顶后静默回退至本地 L0+L1。",
          proof: "自动本地降级",
        },
      ],
    },
    controlCenter: {
      heading: "可选桌面控制中心，核心包零 WebKit 依赖",
      lead: "核心包 zeta-ime 保持极简无 WebKit 依赖，终端党可以纯 CLI 驱动；需要图形界面时，再按需安装 Tauri v2 打造的 zeta-ime-gui。",
      points: [
        "3 步开箱引导向导，几分钟完成词库拉取与本地运行环境初始化",
        "托管 llama-server 与 GGUF 模型下载，内置 hf-mirror.com 国内镜像加速",
        "悬浮胶囊实时主题工坊、个人词库与纠错记忆管理、7 项一键健康体检",
      ],
      caption:
        "zeta-gui（Tauri v2）桌面控制中心：本地 Qwen3 重排管理、云端预算护栏与零明文耗时遥测。",
    },
    install: {
      heading: "两分钟完成安装",
      lead: "核心与界面拆包分发：zeta-ime 包含守护进程、Wayland 前端与 CLI，zeta-ime-gui 为可选图形控制中心。",
      copyLabel: "复制命令",
      copiedLabel: "已复制",
      releasesLinkLabel: "前往 GitHub Releases 下载发布包",
      tabs: [
        {
          id: "tarball",
          label: "Linux 预编译包",
          summary:
            "从 GitHub Releases 下载预编译 x86_64 压缩包，默认安装到 ~/.local。",
          code: `# 1. 安装核心输入法（传入 --prefix /usr/local 可全局安装）
tar -xzf zeta-v0.1.0-linux-x86_64.tar.gz
cd zeta-v0.1.0-linux-x86_64
./install.sh

# 2. 可选：安装桌面控制中心 GUI
tar -xzf zeta-gui-v0.1.0-linux-x86_64.tar.gz
cd zeta-gui-v0.1.0-linux-x86_64
./install.sh`,
          note: "运行依赖：librime、libxkbcommon、wayland、cairo、pango（安装 zeta-gui 另需 webkit2gtk-4.1 与 gtk3）。",
        },
        {
          id: "arch",
          label: "Arch Linux",
          summary:
            "使用仓库 packaging/arch 目录内维护好的拆包 PKGBUILD 本地构建并安装。",
          code: `git clone https://github.com/lxbme/Zeta.git
cd Zeta/packaging/arch

# 推荐：直接打包 GitHub Releases 预编译二进制（x86_64 秒装）
makepkg -p PKGBUILD-bin -si

# 或从源码编译安装（支持 x86_64 / aarch64）
makepkg -si`,
          note: "自动拆包为 zeta-ime 与 zeta-ime-gui，由 pacman 统一管理卸载与更新。",
        },
        {
          id: "setup",
          label: "首次启用与体检",
          summary:
            "退出 fcitx5 或 ibus，启动 systemd 用户服务，一键拉取词库并运行健康检查。",
          code: `zeta-cli init
systemctl --user daemon-reload
systemctl --user enable --now zeta-daemon.service zeta-wayland.service

# 拉取雾凇拼音 rime-ice 与万象 N-gram 语法模型
zeta-cli init --fetch-dict
systemctl --user restart zeta-daemon.service

# 可选：安装内置 llama-server 运行时与本地推荐模型
zeta-cli models install-runtime
zeta-cli models download qwen3-1.7b-q4
zeta-cli models use managed --target qwen3-1.7b-q4 --persist

zeta-cli doctor`,
          note: "也可直接启动 zeta-gui，在 3 步开箱向导里图形化完成词库与模型配置。",
        },
      ],
      compatHeading: "平台兼容性矩阵",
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
          notes: "依赖合成器对输入法协议的支持度",
        },
        {
          platform: "Windows (TSF) / macOS (IMKit)",
          status: "planned",
          statusLabel: "规划中",
          notes: "核心引擎与 Named Pipe IPC 已通过 Windows CI 验证，原生外壳开发中",
        },
        {
          platform: "X11 / 纯 XWayland 应用",
          status: "unsupported",
          statusLabel: "不支持",
          notes: "架构设计为纯原生 Wayland 输入法",
        },
      ],
      roadmapHeading: "开发路线图",
      roadmapPhases: [
        {
          phase: "Phase 1-2",
          status: "done",
          statusLabel: "已完成",
          title: "跨平台 Rust 核心引擎",
          detail:
            "librime、雾凇拼音与万象 N-gram、流式替换模式、L2/L3 混合管线、隐私护栏与 56 组离线回归基准。",
        },
        {
          phase: "Phase 3",
          status: "done",
          statusLabel: "已完成",
          title: "Linux Wayland 产品化",
          detail:
            "纯 Rust zeta-wayland 前端、5 套主题悬浮胶囊、Waybar 托盘、托管 llama-server 与 Tauri v2 控制中心。",
        },
        {
          phase: "Phase 3.4",
          status: "next",
          statusLabel: "下一阶段",
          title: "Windows 原生 TSF 外壳",
          detail:
            "Direct2D 悬浮胶囊，复用已通过 Windows CI 验证的核心守护进程与 Named Pipe IPC。",
        },
        {
          phase: "Phase 4",
          status: "planned",
          statusLabel: "后续规划",
          title: "macOS 原生 InputMethodKit",
          detail: "原生 macOS 输入法外壳，共享同一套 Rust 核心引擎与配置文件。",
        },
      ],
    },
    footer: {
      tagline: "面向开发者的离线优先中英双语自动切换输入法。",
      colProject: "项目",
      colDocs: "文档",
      colCommunity: "社区",
      licenseNote: "基于 MIT License 开源发布。",
      acknowledgments: "致谢 librime、rime-ice、wanxiang、llama.cpp 与 Tauri。",
    },
  },
};
