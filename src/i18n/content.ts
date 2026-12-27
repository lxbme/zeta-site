import { version } from "../../package.json";

export type Locale = "en" | "zh";

export const RELEASE_TAG = `v${version}`;
export const GITHUB_REPO = "https://github.com/lxbme/Zeta";
export const GITHUB_RELEASES = GITHUB_REPO + "/releases";
export const GITHUB_ISSUES = GITHUB_REPO + "/issues";
export const GITHUB_ARCH_DOC = GITHUB_REPO + "/blob/main/docs/architecture.md";
export const GITHUB_ROADMAP_DOC = GITHUB_REPO + "/blob/main/docs/roadmap.md";
export const GITHUB_LICENSE = GITHUB_REPO + "/blob/main/LICENSE";
export const releaseURL = GITHUB_RELEASES + "/download/" + RELEASE_TAG + "/";
export const core = `zeta-${RELEASE_TAG}-linux-x86_64`;
export const gui = `zeta-gui-${RELEASE_TAG}-linux-x86_64`;
export const setup = "Zeta-Setup.exe";
export const quick = "curl -fsSL https://zetatype.com/install.sh | bash";
export const nightly = "curl -fsSL https://zetatype.com/install-nightly.sh | bash";

function siteContent(locale: Locale) {
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);
  return {
    meta: {
      title: t(
        "Zeta — Chinese and English input for Windows and Linux",
        "Zeta 输入法 — 在 Windows 和 Linux 上离线中英混输",
      ),
      description: t(
        "Type code in English and comments in Chinese without switching input modes. Zeta converts pinyin on your computer and works offline on Windows x64 and Linux Wayland.",
        "Zeta 是开源的中英双语输入法。代码照常输入，在注释里敲拼音、按空格就能写中文。支持 Windows x64 和 Linux Wayland，离线也能用。",
      ),
      switchLocaleLabel: t("简体中文", "English"),
    },
    nav: {
      moments: t("Examples", "输入示例"),
      capsule: t("Themes", "候选窗"),
      privacy: t("Privacy", "隐私"),
      docs: t("Docs", "文档"),
      download: t("Download", "下载"),
      themeToggleLabel: t("Dark mode", "深色模式"),
    },
    hero: {
      title: t("Chinese and English", "中英文混输"),
      second: t("without switching.", "不用切换输入法"),
      description: t(
        "Press Space to convert pinyin and keep your code intact.",
        "按空格将拼音转成中文，代码和英文不变。",
      ),
      platforms: t(
        "Zeta works offline on Windows and Linux.",
        "Zeta 是 Windows 和 Linux 上的开源输入法。",
      ),
      download: t("Download Zeta", "下载 Zeta"),
    },
    moments: {
      heading: t("What does Space convert?", "按下空格，什么会变？"),
      description:
        locale === "zh"
          ? [
              "Zeta 根据当前应用",
              "和光标附近的文字",
              "判断哪一段是拼音。",
              "试试在注释、",
              "聊天和终端里",
              "分别按下空格。",
            ]
          : "Zeta looks at the app and the text around your cursor. Try the same key in a comment, a chat or a terminal.",
      items: [
        {
          label: t("Comment", "代码注释"),
          before: "// dayin count de zhi",
          after: "// 打印 count 的值",
          note: t(
            "The variable count keeps its spelling in the comment.",
            "注释里的变量名 count 保留原样。",
          ),
        },
        {
          label: t("Chat", "聊天"),
          before: 'yong print("aaa") shuchu',
          after: '用 print("aaa") 输出',
          note: t(
            "The quotes and parentheses in the Python call stay intact.",
            "函数里的引号和括号仍是半角符号。",
          ),
        },
        {
          label: t("Notes", "笔记"),
          before: "shangchuandaoGitHub",
          after: "上传到 GitHub",
          note: t(
            "Zeta separates pinyin from GitHub and keeps the capital letters.",
            "拼音和 GitHub 可以连着敲，英文大小写不变。",
          ),
        },
        {
          label: t("Terminal", "终端"),
          before: 'git commit -m "fix bug"',
          after: 'git commit -m "fix bug"',
          note: t(
            "In a recognized terminal, the command passes through as typed.",
            "识别到终端后，命令会按原样输入。",
          ),
        },
      ],
    },
    center: {
      heading: t("Control Center", "控制中心"),
      items: [
        {
          id: "general",
          label: t("Typing", "常规与输入"),
          detail: t(
            "Convert pinyin in place or switch to a traditional candidate list to choose words before inserting them.",
            "选择直接在原文中转换拼音，或先在候选窗里选好词再上屏。",
          ),
        },
        {
          id: "voice",
          label: t("Voice input", "语音输入"),
          detail: t(
            "Choose a microphone, set a recording shortcut and pick a local or remote speech service.",
            "选择麦克风、设置录音快捷键，再选择本地或在线识别服务。",
          ),
        },
        {
          id: "model",
          label: t("AI models", "AI 模型"),
          detail: t(
            "Choose a model to rank candidates and another to check sentences. Both are optional.",
            "可以分别为选词和整句纠错指定模型。两项都不开，照样能打字。",
          ),
        },
        {
          id: "theme",
          label: t("Appearance", "胶囊外观"),
          detail: t(
            "Preview changes to the candidate bar as you adjust the type size, colors and spacing.",
            "调整字号、配色和间距，随时预览候选窗的实际效果。",
          ),
        },
        {
          id: "checks",
          label: t("Diagnostics", "系统体检"),
          detail: t(
            "Check whether the pinyin engine, dictionaries and configured models are available.",
            "检查拼音引擎、词库和已配置的模型是否可用。",
          ),
        },
      ],
    },
    architecture: {
      heading: t("How Zeta chooses a word", "Zeta 怎么选词"),
      items: [
        [
          t("Recognize code", "识别代码"),
          t("Local", "本地"),
          t(
            "Zeta checks the active app and the syntax near the cursor. In code, it leaves identifiers, URLs and punctuation alone.",
            "Zeta 先看正在使用的应用和光标附近的语法。识别出代码后，标识符、网址和标点都按原样输入。",
          ),
        ],
        [
          t("Match pinyin", "查找拼音"),
          t("Local", "本地"),
          t(
            "Rime looks up pinyin in local dictionaries. Zeta weighs those matches alongside English words and terms you used recently.",
            "Rime 从本地词库查找拼音。Zeta 结合英文词表和近期用过的词，给候选词排序。",
          ),
        ],
        [
          t("Rank alternatives", "调整候选顺序"),
          t("Optional", "可选"),
          t(
            "A local model can use nearby text to reorder the candidates. Configure llama.cpp or Ollama in Control Center.",
            "本地模型可以根据上下文调整候选顺序。在控制中心可配置 llama.cpp 或 Ollama。",
          ),
        ],
        [
          t("Check the sentence", "检查整句"),
          t("Optional", "可选"),
          t(
            "After a pause, a model can suggest a correction. Press Alt + Enter to accept a suggestion or turn on automatic corrections in settings.",
            "停顿时，模型会结合整句给出修改建议。按 Alt + Enter 采纳，也可以在设置中开启自动修改。",
          ),
        ],
      ],
    },
    privacy: {
      heading: t("What stays on your device?", "哪些内容留在本机？"),
      items: [
        [
          t("Offline typing", "离线打字"),
          t(
            "Once the dictionaries are installed, Zeta can convert pinyin without a network connection. Cloud checks are off by default.",
            "装好词库后，断网也能将拼音转成中文。云端纠错默认关闭。",
          ),
        ],
        [
          t("Passwords and PINs", "密码和 PIN 码"),
          t(
            "When Wayland marks a field as a password or PIN, Zeta passes the keystrokes through without buffering them or calling a model.",
            "当 Wayland 把输入框标记为密码或 PIN 码时，Zeta 直接传递按键，不缓存内容，也不调用模型。",
          ),
        ],
        [
          t("Remote services", "远程服务"),
          t(
            "If you enable a remote model, it may receive nearby text for corrections. A remote speech service receives the audio you record. Choose local services to keep both on your device.",
            "启用远程模型后，纠错时可能会发送光标附近的文字。使用在线语音识别时，录音会发送给所选服务。想让这些内容留在本机，请选择本地服务。",
          ),
        ],
        [
          t("Usage statistics", "使用统计"),
          t(
            "Local statistics include response times, request counts and estimated costs. They don’t include the text you type.",
            "本地统计包含响应耗时、请求次数和预估费用，不收录输入原文。",
          ),
        ],
      ],
    },
    install: {
      heading: t("Install Zeta", "安装 Zeta"),
      tabs: [
        {
          id: "quick",
          label: t("Linux", "Linux"),
          code: quick,
          summary: t(
            "On Linux Wayland x86_64, the installer verifies the archives, downloads dictionaries and starts the user services.",
            "适用于 Linux Wayland x86_64。脚本会校验安装包、下载词库并启动用户服务。",
          ),
        },
        {
          id: "nightly",
          label: "Nightly",
          code: nightly,
          summary: t(
            "Try the latest Linux changes. Nightly builds can be unstable. Run the stable installer again to switch back.",
            "试用 Linux 开发版，可能不稳定。重新运行稳定版安装脚本即可切回。",
          ),
        },
        {
          id: "tarball",
          label: t("Archives", "压缩包"),
          code: `tar -xzf ${core}.tar.gz\n./${core}/install.sh\ntar -xzf ${gui}.tar.gz\n./${gui}/install.sh`,
          summary: t(
            "Download and verify both Linux archives first. Skip the last two lines if you only need the core input method.",
            "先下载并校验两个 Linux 压缩包。只需要核心输入法时，执行前两行即可。",
          ),
        },
        {
          id: "arch",
          label: "Arch Linux",
          code: `git clone ${GITHUB_REPO}.git\ncd Zeta/packaging/arch\nmakepkg -p PKGBUILD-bin -si`,
          summary: t(
            "Build local pacman packages from the prebuilt x86_64 files. Use makepkg -si for a source build.",
            "用 x86_64 预编译文件制作本地 pacman 软件包。要从源码构建，请把最后一行换成 makepkg -si。",
          ),
        },
        {
          id: "llm",
          label: t("Local model", "本地模型"),
          code: "zeta-cli models install-runtime\nzeta-cli models download qwen3-1.7b-q4\nzeta-cli models use managed --target qwen3-1.7b-q4 --persist\nzeta-cli doctor",
          summary: t(
            "After installing Zeta, you can add a local model to reorder candidates. This downloads the runtime and Qwen3 model.",
            "装好 Zeta 后，可按需下载运行环境和 Qwen3 模型，在本地调整候选词顺序。",
          ),
        },
      ],
    },
  };
}

export type SiteContent = ReturnType<typeof siteContent>;
export const contentByLocale = { en: siteContent("en"), zh: siteContent("zh") };
