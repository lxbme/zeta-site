import { core, gui, quick, setup, GITHUB_REPO, RELEASE_TAG, type Locale } from "./content";
import { platformNames, type Platform } from "./routes";

type Block = string | { cmd: string } | { note: string } | { label: string; link: string };
interface Section {
  id: string;
  title: string;
  blocks: Block[];
}
export interface Doc {
  path: string;
  title: string;
  label: string;
  lead: string;
  sections: Section[];
  platform?: Platform;
  steps?: boolean;
}

const section = (id: string, title: string, ...blocks: Block[]): Section => ({ id, title, blocks });
const cmd = (cmd: string) => ({ cmd });
const note = (note: string) => ({ note });
const link = (label: string, link: string) => ({ label, link });
const services = "zeta-daemon.service zeta-wayland.service";
const start = `zeta-cli init
systemctl --user daemon-reload
systemctl --user enable --now ${services}`;
const dictionaries = "zeta-cli init --fetch-dict\nsystemctl --user restart zeta-daemon.service";

export function getDocs(locale: Locale): Doc[] {
  const t = (en: string, zh: string) => (locale === "zh" ? zh : en);
  const troubleshooting = link(t("Troubleshooting", "常见问题排查"), "/docs/troubleshooting/");
  const platformLinks = link(t("Choose your platform", "选择平台指南"), "/docs/#platforms");
  const tryTyping = t(
    "In a native Wayland chat app, type `xiufule zhege bug` and press Space. Look for `修复了这个 bug`. Use Alt + Backspace to undo the conversion. Terminal commands normally pass through unchanged.",
    "在原生 Wayland 聊天应用中输入 `xiufule zhege bug`，按空格后应看到「修复了这个 bug」。按 Alt + Backspace 可撤回转换。终端默认直通英文，请在聊天窗口测试。",
  );
  const startSection = section(
    "activate",
    t("Activate Zeta", "启用输入法"),
    t(
      "Quit Fcitx5 or IBus first. Initialize Zeta in your Wayland session, then start both user services.",
      "先退出 Fcitx5 或 IBus。在当前 Wayland 会话中初始化配置，启动守护进程和输入法前端。",
    ),
    cmd(start),
    t(
      "Fetch the Rime dictionaries, restart the daemon and check the result.",
      "下载雾凇拼音和万象词库，重启守护进程，检查运行状态。",
    ),
    cmd(dictionaries + "\nzeta-cli doctor"),
    tryTyping,
    platformLinks,
  );
  const overview: Doc = {
    path: "/docs/",
    label: t("Overview", "文档概览"),
    title: t("Zeta docs", "Zeta 文档"),
    lead: t(
      "Install Zeta on Windows x64 or Linux Wayland and try your first line of mixed Chinese and English.",
      "在 Windows x64 或 Linux Wayland 上安装 Zeta，试着在同一句话里输入中文和英文。",
    ),
    sections: [
      section(
        "start",
        t("Choose an installation method", "选择安装方式"),
        t(
          "On Windows, use the offline installer. On Linux, the install script downloads dictionaries and starts the user services. You can also install from archives or build Arch packages.",
          "Windows 用户可直接运行离线安装包。Linux 用户可用脚本下载词库并启动服务，也可以手动解压安装，在 Arch Linux 上还可以自行打包。",
        ),
        link(t("Install on Windows", "安装 Windows 版"), "/guides/windows/"),
        link(t("Install on Linux", "安装 Linux 版"), "/docs/installation/"),
        link(t("Install from a Linux archive", "手动安装 Linux 预编译包"), "/docs/manual-install/"),
        link(t("Build Arch packages", "构建 Arch Linux 软件包"), "/guides/arch-linux/"),
      ),
      section(
        "platforms",
        t("Platform guides", "平台配置指南"),
        t(
          "Select Zeta in Windows or check window detection for your Wayland compositor.",
          "了解如何在 Windows 中启用 Zeta，或在 Wayland 桌面下检查窗口识别。",
        ),
      ),
      section(
        "typing",
        t("Try bilingual typing", "试试中英混输"),
        t(
          "In a blank chat draft, type `xiufule zhege bug` and press Space. You should see `修复了这个 bug`. Press Alt + Backspace to undo.",
          "在空白聊天框输入 `xiufule zhege bug`，按空格后应看到「修复了这个 bug」。按 Alt + Backspace 可以撤回转换。",
        ),
        t(
          "Press Tab after typing pinyin to see local candidates. Choose with 1–9 or press Esc to cancel.",
          "输入拼音后按 Tab 打开本地候选栏，按数字键 1–9 选词，按 Esc 取消。",
        ),
        troubleshooting,
      ),
    ],
  };
  const install: Doc = {
    path: "/docs/installation/",
    label: t("Install on Linux", "Linux 安装"),
    title: t("Install Zeta on Linux", "在 Linux 上安装 Zeta"),
    lead: t(
      "Install the latest stable release on Linux Wayland. The installer sets up the input method, Chinese dictionaries and user services.",
      "在 Linux Wayland 上安装最新稳定版。安装脚本会配置输入法、下载中文词库，并启动用户服务。",
    ),
    steps: true,
    sections: [
      section(
        "requirements",
        t("Check your environment", "检查运行环境"),
        t(
          "Open a terminal in Hyprland, Sway or Niri. Check for an `x86_64` processor, a Wayland display and a running systemd user session.",
          "在 Hyprland、Sway 或 Niri 桌面中打开终端。确认处理器架构为 `x86_64`，Wayland 显示名称非空，且 systemd 用户服务可用。",
        ),
        cmd(
          'uname -m\necho "$WAYLAND_DISPLAY"\nsystemctl --user show-environment | grep WAYLAND_DISPLAY',
        ),
        note(
          t(
            "Quit Fcitx5 or IBus before installing. Only one input method can use the Wayland input-method protocol on a seat at a time.",
            "安装前请先退出 Fcitx5 或 IBus，避免多个输入法争用同一个 Wayland 输入接口。",
          ),
        ),
      ),
      section(
        "install",
        t("Run the installer", "运行安装脚本"),
        t(
          "Run this as your normal user. Zeta verifies the SHA-256 checksums and installs to `~/.local` by default. If libraries are missing, follow the package manager instructions printed by the script, then run it again.",
          "以普通用户身份运行以下命令。脚本会校验安装包的 SHA-256，默认安装到 `~/.local`。若提示缺少依赖库，请按脚本给出的命令补齐依赖，再重新运行。",
        ),
        cmd(quick),
        link(t("Inspect the script", "查看安装脚本"), "/install.sh"),
        t(
          "Zeta includes the control center when WebKitGTK 4.1 and GTK 3 are available. To install only the core, use this command instead.",
          "系统有 WebKitGTK 4.1 和 GTK 3 时，脚本会同时安装控制中心。只需要核心输入法时，改用下面的命令。",
        ),
        cmd(quick + " -s -- --core-only"),
      ),
      section(
        "verify",
        t("Verify the installation", "验证安装结果"),
        t(
          "Both services should report `active`. If the shell cannot find zeta-cli, add `~/.local/bin` to your PATH.",
          "两个服务都应显示 `active`。如果找不到 zeta-cli，请将 `~/.local/bin` 加入 PATH。",
        ),
        cmd(`systemctl --user is-active ${services}\nzeta-cli doctor`),
        tryTyping,
        platformLinks,
      ),
      section(
        "update",
        t("Update or uninstall", "更新与卸载"),
        t(
          "Run the original installer again to update. To remove a script installation while keeping settings and user data, run the command below. Use pacman for Arch packages.",
          "重新运行原安装命令即可更新。下方命令仅用于卸载脚本安装的版本，会保留配置和个人数据。通过 Arch 软件包安装的版本请用 pacman 管理。",
        ),
        cmd(quick + " -s -- --uninstall"),
        troubleshooting,
      ),
    ],
  };
  const manual: Doc = {
    path: "/docs/manual-install/",
    label: t("Linux archives", "Linux 压缩包"),
    title: t("Install from a Linux archive", "手动安装 Linux 预编译包"),
    lead: t(
      "Download the Linux x86_64 archives for " +
        RELEASE_TAG +
        ", verify the files and enable Zeta in your Wayland session.",
      "手动下载 " + RELEASE_TAG + " 的 Linux x86_64 压缩包，校验文件并在 Wayland 会话中启用 Zeta。",
    ),
    steps: true,
    sections: [
      section(
        "download",
        t("Get the files", "准备安装文件"),
        t(
          "Save the core archive and `SHA256SUMS` in the same directory. The control center archive is optional. Run the following commands from that directory.",
          "将核心包和 `SHA256SUMS` 保存到同一目录。需要控制中心时，再下载可选的 GUI 包。以下命令都从下载目录运行。",
        ),
        link(t("Download packages", "下载软件包"), "/download/#packages"),
        note(
          t(
            "The core needs librime, libxkbcommon, Wayland, Cairo and Pango. The control center also needs WebKitGTK 4.1 and GTK 3.",
            "核心依赖 librime、libxkbcommon、Wayland、Cairo 和 Pango。控制中心还需要 WebKitGTK 4.1 和 GTK 3。",
          ),
        ),
      ),
      section(
        "verify",
        t("Check the SHA-256 sums", "校验 SHA-256"),
        cmd("sha256sum --check --ignore-missing SHA256SUMS"),
        t(
          "Confirm that each archive you downloaded appears with an `OK` result. Stop if any file fails or is missing from the results.",
          "确认每个下载的压缩包都出现在结果中且显示 `OK` 或「成功」。如果文件缺失或校验不通过，请停止安装。",
        ),
      ),
      section(
        "extract",
        t("Install the core", "安装核心包"),
        cmd(`tar -xzf ${core}.tar.gz\n./${core}/install.sh`),
        t(
          "If you also downloaded the control center, install it from the same directory.",
          "如果也下载了控制中心，在同一目录继续运行。",
        ),
        cmd(`tar -xzf ${gui}.tar.gz\n./${gui}/install.sh`),
        t(
          "Make the binaries available in the current Bash or Zsh session. Add the same line to your shell profile if needed.",
          "让当前 Bash 或 Zsh 会话能找到程序。如果原先没有这个路径，也请将此行加入 shell 配置文件。",
        ),
        cmd('export PATH="$HOME/.local/bin:$PATH"'),
      ),
      startSection,
      section(
        "remove",
        t("Uninstall", "卸载"),
        t(
          "Run the uninstaller from the extracted core package. It preserves your personal data and configuration.",
          "从解压后的核心包运行卸载脚本，个人数据和配置会保留。",
        ),
        cmd(`./${core}/uninstall.sh`),
      ),
    ],
  };
  const windows: Doc = {
    path: "/guides/windows/",
    platform: "windows",
    label: platformNames.windows,
    title: t("Install Zeta on Windows", "在 Windows 上安装 Zeta"),
    lead: t(
      "The x64 offline installer includes the Windows input method, the Rime Ice dictionary and Control Center. It runs without a separate Visual C++ runtime installation.",
      "x64 离线安装包包含 Windows 原生输入法、雾凇拼音和控制中心，无需另装 Visual C++ 运行库。",
    ),
    steps: true,
    sections: [
      section(
        "install",
        t("Run the installer", "运行安装包"),
        t(
          `Download and open \`${setup}\`. Choose 立即安装 (Install now) for a first installation. To update, quit Control Center and choose 重新安装 (Reinstall).`,
          `下载并运行 \`${setup}\`。首次安装时点击「立即安装」。从旧版升级时，请先退出控制中心，再点击「重新安装」。`,
        ),
        link(t("Get the Windows installer", "下载 Windows 安装包"), "/download/#windows"),
      ),
      section(
        "activate",
        t("Select Zeta", "启用 Zeta"),
        t(
          "Click 打开控制中心 (Open Control Center) to finish setup. Click a text field, press Win + Space and select Zeta. Look for the white Z on a black background.",
          "点击「打开控制中心」，完成首次设置。把光标放进文本框，按 Win + 空格，选择黑底白色 Z 图标的 Zeta。",
        ),
        note(
          t(
            "If Windows still shows the old icon after an upgrade, you can use Zeta right away. To refresh the icon, save your work, sign out of Windows and sign back in.",
            "升级后如果仍显示旧图标，选择 Zeta 就能正常输入。要刷新图标，请先保存工作，注销 Windows 后重新登录。",
          ),
        ),
      ),
      section(
        "verify",
        t("Test pinyin", "测试拼音输入"),
        t(
          "Type `nihao` in a blank chat draft and press Space. Check that you see 你好. You can clear the draft without sending it.",
          "在空白聊天框里输入 `nihao`，按空格后应看到「你好」。确认后清空草稿即可。",
        ),
        troubleshooting,
      ),
    ],
  };
  const arch: Doc = {
    path: "/guides/arch-linux/",
    platform: "arch-linux",
    label: "Arch Linux",
    title: t("Install Zeta on Arch Linux", "在 Arch Linux 上安装 Zeta"),
    lead: t(
      "Use makepkg to build local pacman packages. Choose prebuilt binaries for x86_64 or compile from source on x86_64 or aarch64.",
      "使用 makepkg 在本地构建软件包，交给 pacman 管理。x86_64 可直接使用预编译包，aarch64 请从源码构建。",
    ),
    steps: true,
    sections: [
      section(
        "prepare",
        t("Prepare the build tools", "准备打包环境"),
        t(
          "Install the build tools and clone the packaging files. Inspect the PKGBUILD you plan to use. Run makepkg as your regular user.",
          "安装打包工具，获取仓库中的构建文件。运行前请检查你选择的 PKGBUILD，并用普通用户执行 makepkg。",
        ),
        cmd(
          `sudo pacman -S --needed base-devel git\ngit clone ${GITHUB_REPO}.git\ncd Zeta/packaging/arch`,
        ),
        note(
          t(
            "Avoid mixing pacman packages with an existing install in ~/.local. Remove the previous installation using its original method first.",
            "避免与 ~/.local 下的旧版本混用。已有脚本版或手动安装版时，请先按原安装方式卸载。",
          ),
        ),
      ),
      section(
        "packages",
        t("Choose one build", "选择一种打包方式"),
        t(
          "On x86_64 the binary recipe builds `zeta-ime-bin` and `zeta-ime-gui-bin` from release archives.",
          "在 x86_64 上可直接用发布包生成 `zeta-ime-bin` 和 `zeta-ime-gui-bin`。",
        ),
        cmd("makepkg -p PKGBUILD-bin -si"),
        t(
          "Alternatively, build `zeta-ime` and `zeta-ime-gui` from source on x86_64 or aarch64. Skip this if you used the binary recipe.",
          "也可从源码生成 `zeta-ime` 和 `zeta-ime-gui`，支持 x86_64 和 aarch64。已安装二进制包请跳过。",
        ),
        cmd("makepkg -si"),
      ),
      startSection,
      section(
        "upgrade",
        t("Upgrade packages", "升级软件包"),
        t(
          "From the same packaging directory, pull the latest recipes, repeat your chosen makepkg command, then reload the user services.",
          "在原打包目录执行 `git pull --ff-only` 获取最新构建文件，重复所选的 makepkg 命令，然后重新加载服务。",
        ),
        cmd(`systemctl --user daemon-reload\nsystemctl --user restart ${services}`),
      ),
    ],
  };
  const trouble: Doc = {
    path: "/docs/troubleshooting/",
    label: t("Troubleshooting", "常见问题"),
    title: t("Troubleshooting", "常见问题排查"),
    lead: t(
      "Start with the Windows installer if setup fails. For Linux, check the services, the Wayland session and your dictionaries.",
      "Windows 安装失败时，先检查安装包版本。Linux 用户可以依次检查用户服务、Wayland 会话和词库。",
    ),
    sections: [
      section(
        "windows",
        t("Windows reports a missing DLL", "Windows 提示缺少 DLL"),
        t(
          "If v0.3.0 reports that `VCRUNTIME140.dll` is missing, download the updated installer and choose 重新安装 (Reinstall).",
          "如果 v0.3.0 提示缺少 `VCRUNTIME140.dll`，请下载新版安装包，运行后点击「重新安装」。",
        ),
        link(t("Windows installation guide", "Windows 安装指南"), "/guides/windows/"),
      ),
      section(
        "path",
        t("Linux can’t find zeta-cli", "Linux 找不到 zeta-cli"),
        t(
          "For the default script or archive installation, add the binary directory to PATH. In Bash or Zsh, try the following and then save the export in your shell profile.",
          "如果使用脚本或压缩包默认安装，请先在 Bash 或 Zsh 中补上程序目录。确认有效后，将 export 行保存到 shell 配置文件。",
        ),
        cmd('export PATH="$HOME/.local/bin:$PATH"\nzeta-cli doctor'),
      ),
      section(
        "service",
        t("Wayland services are inactive", "Wayland 服务没有启动"),
        t(
          "Exit any competing input method and disable its autostart. From a terminal in your desktop session, check both units and read the latest log entries.",
          "退出其他输入法并关闭其自启动，在桌面会话的终端中检查两项服务并读取最近的日志。",
        ),
        cmd(
          `systemctl --user status ${services} --no-pager\njournalctl --user -u zeta-daemon -u zeta-wayland -n 40 --no-pager`,
        ),
        t(
          "If the logs mention a missing Wayland display, follow the guide for your compositor before restarting Zeta.",
          "如果日志提示找不到 Wayland 显示，请先按照对应合成器的指南导入会话环境，再重启 Zeta。",
        ),
        platformLinks,
      ),
      section(
        "pinyin",
        t("Pinyin stays in English on Linux", "Linux 下拼音没有转换"),
        tryTyping,
        t(
          "If it still fails, check whether the application uses native Wayland. For a failed dictionary download, reconnect and retry.",
          "若仍无法转换，请确认应用运行在原生 Wayland 下。如果安装时下载词库失败，恢复网络后再试。",
        ),
        cmd(dictionaries + "\nzeta-cli doctor"),
      ),
      section(
        "gui",
        t("Control Center is missing on Linux", "Linux 下找不到控制中心"),
        t(
          "The installer skips the GUI when WebKitGTK 4.1 or GTK 3 is missing. Install those dependencies, then run the installer with the GUI flag or install the separate GUI archive.",
          "缺少 WebKitGTK 4.1 或 GTK 3 时，安装脚本会跳过图形界面。补齐依赖后，可用以下命令明确要求安装控制中心，或单独安装 GUI 包。",
        ),
        cmd(quick + " -s -- --with-gui"),
      ),
    ],
  };
  const desktops = [
    {
      id: "hyprland",
      variable: "HYPRLAND_INSTANCE_SIGNATURE",
      check: "hyprctl activewindow",
      detail: t(
        "Hyprland assigns a signature to each running instance. Zeta uses it to locate the active-window and event sockets.",
        "Hyprland 为每个运行实例分配独立标识。Zeta 根据它找到活动窗口和事件套接字，区分代码编辑器、终端和聊天窗口。",
      ),
      result: t(
        "Look for the active window’s class and title. If the command fails, reopen the terminal inside the current Hyprland session.",
        "输出应包含活动窗口的 class 和 title。如果查询失败，请在当前 Hyprland 会话内重新打开终端。",
      ),
      fix: t(
        "The signature changes across sessions. Never hard-code it in your shell profile. If you use exec-once, check it for a second input method.",
        "重新登录后实例标识会变化，请勿将它写死在 shell 配置中。如果使用 exec-once，请检查是否启动了其他输入法。",
      ),
    },
    {
      id: "sway",
      variable: "SWAYSOCK",
      check: "swaymsg -t get_version",
      detail: t(
        "Zeta connects to Sway’s i3-compatible IPC socket and follows window focus and title changes.",
        "Zeta 通过 Sway 兼容 i3 的 IPC 套接字监听窗口焦点和标题变化，让代码与聊天使用不同的输入策略。",
      ),
      result: t(
        "You should see the running Sway version. A socket error usually means this terminal inherited another session’s environment.",
        "应看到正在运行的 Sway 版本。若提示套接字错误，请检查终端是否继承了另一个会话的环境。",
      ),
      fix: t(
        "When Sway starts from a TTY, make sure its session variables reach systemd. Review exec and exec_always in your Sway config for other input methods.",
        "从 TTY 启动 Sway 时，请确认 systemd 收到了会话变量。检查 Sway 配置的 exec 和 exec_always 中是否有其他输入法。",
      ),
    },
    {
      id: "niri",
      variable: "NIRI_SOCKET",
      check: "niri msg focused-window",
      detail: t(
        "Zeta reads Niri’s event stream to follow the focused window and its app ID as you move between columns.",
        "在 Niri 的不同列之间切换时，Zeta 会通过事件流跟踪焦点窗口和应用 ID，自动调整输入策略。",
      ),
      result: t(
        "Focus the terminal before running the command. The result should identify the terminal window and its app ID.",
        "将焦点放在终端后执行命令，输出应列出当前终端窗口和应用 ID。",
      ),
      fix: t(
        "After starting a new Niri session, check that the socket path is current. Look for competing input methods in spawn-at-startup entries in config.kdl.",
        "重新登录 Niri 后，请确认套接字路径已更新。查看 config.kdl 中的 spawn-at-startup，避免同时启动多个输入法。",
      ),
    },
  ] as const;
  const compositorDocs = desktops.map(({ id, variable, check, detail, result, fix }): Doc => {
    const name = platformNames[id];
    return {
      path: "/guides/" + id + "/",
      label: name,
      platform: id,
      steps: true,
      title: t(`Set up Zeta on ${name}`, `在 ${name} 上配置 Zeta`),
      lead: detail,
      sections: [
        section(
          "session",
          t(`Check the ${name} session`, `检查 ${name} 会话`),
          t(
            `Open a terminal inside ${name}. Both variables should have values and the last command should reach the compositor.`,
            `在 ${name} 桌面内打开终端。前两行都应输出非空值，最后一行用来确认合成器可以响应请求。`,
          ),
          cmd(`echo "$WAYLAND_DISPLAY"\necho "$${variable}"\n${check}`),
          result,
        ),
        section(
          "install",
          t("Install Zeta", "安装 Zeta"),
          t(
            "Skip this step if Zeta is already installed. On Linux x86_64, exit Fcitx5 or IBus, then run the installer as your normal user.",
            "如果已安装 Zeta，请跳过这一步。在 Linux x86_64 上，先退出 Fcitx5 或 IBus，再以普通用户身份运行脚本。",
          ),
          cmd(quick),
          link(t("More installation options", "其他安装方式"), "/download/"),
        ),
        section(
          "environment",
          t("Pass the session to systemd", "同步会话环境"),
          t(
            `Check that systemd sees the same WAYLAND_DISPLAY and ${variable} values as your terminal.`,
            `确认 systemd 中的 WAYLAND_DISPLAY 和 ${variable} 与终端里一致。`,
          ),
          cmd(`systemctl --user show-environment | grep -E '^(WAYLAND_DISPLAY|${variable})='`),
          t(
            "If either value is missing or stale, import the current session and restart both services.",
            "如果值缺失或指向旧会话，请从当前桌面导入变量，再重启服务。",
          ),
          cmd(
            `systemctl --user import-environment WAYLAND_DISPLAY ${variable}\nsystemctl --user restart ${services}`,
          ),
          note(fix),
        ),
        section(
          "verify",
          t("Verify window tracking", "验证窗口识别"),
          cmd("zeta-cli ping\nzeta-cli doctor"),
          t(
            `Look for \`Tracker: ${id}\` in the ping output. If you see another tracker, check for leftover compositor variables in the systemd user environment.`,
            `在 ping 的输出中查找 \`Tracker: ${id}\`。如果显示其他跟踪器，请检查 systemd 用户环境中是否残留其他合成器的变量。`,
          ),
          tryTyping,
          troubleshooting,
        ),
      ],
    };
  });
  return [overview, install, manual, trouble, windows, ...compositorDocs, arch];
}
