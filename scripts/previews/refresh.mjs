// Refresh the static artwork from a local Zeta release. Requires the GUI's pnpm
// dependencies and Playwright browser, git, tar, Rust, Cairo/Pango and ImageMagick.
// Usage: node scripts/previews/refresh.mjs [../Zeta]
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const repo = resolve(process.argv[2] ?? join(root, "../Zeta"));
const require = createRequire(import.meta.url);
const tag = "v" + require("../../package.json").version;
const modules = join(repo, "apps/zeta-gui/node_modules");
const { chromium } = require(join(modules, "@playwright/test"));
const temp = mkdtempSync(join(tmpdir(), "zeta-previews-"));
const output = join(root, "public/previews");
// The image and its clickable targets must use the same list, in the same order.
const words = ["世界", "视界", "时节", "师姐", "石阶"];
const gui = join(temp, "apps/zeta-gui");
const states = {
  general: "常规与输入",
  voice: "语音输入",
  model: "AI 模型",
  theme: "胶囊外观",
  checks: "系统体检",
};
function run(exe, args, cwd = temp) {
  execFileSync(exe, args, { cwd, stdio: "inherit" });
}

async function captureGUI() {
  symlinkSync(modules, join(gui, "node_modules"), "dir");
  run(process.execPath, [join(modules, "vite/bin/vite.js"), "build"], gui);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    for (const mode of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width: 1060, height: 720 },
        deviceScaleFactor: 1.5,
        reducedMotion: "reduce",
      });
      // The GUI ships a browser preview with fixtures. Never invoke a running daemon.
      await page.route("**/*", (route) => {
        const { origin, pathname } = new URL(route.request().url());
        if (origin !== "http://zeta.test") return route.abort();
        return route.fulfill({
          path: join(gui, "dist", pathname === "/" ? "index.html" : pathname),
        });
      });
      await page.addInitScript((value) => localStorage.setItem("zeta-gui-ui-theme", value), mode);
      await page.goto("http://zeta.test/");
      await page.waitForSelector(`html[data-theme="${mode}"]`);
      const navigation = page.getByRole("navigation");
      const panel = page.locator('main[aria-busy="false"]');
      for (const [name, label] of Object.entries(states)) {
        await navigation.getByRole("button", { name: label, exact: true }).click();
        // Lazy pages keep the previous panel visible until their bundle loads.
        await panel.getByRole("heading", { level: 1, name: label, exact: true }).waitFor();
        await page.mouse.move(0, 0);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(Array.from(document.images, (img) => img.decode()));
        });
        const path = join(temp, name + "-" + mode + ".png");
        await page.screenshot({ path, animations: "disabled" });
        run("magick", [path, "-define", "webp:lossless=true", name + "-" + mode + ".webp"]);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

try {
  run("git", ["-C", repo, "archive", "-o", join(temp, "release.tar"), tag]);
  run("tar", ["-xf", "release.tar"]);
  const examples = join(temp, "frontends/zeta-capsule/examples");
  mkdirSync(examples, { recursive: true });
  copyFileSync(new URL("render.rs", import.meta.url), join(examples, "preview.rs"));
  run("cargo", [
    "run",
    "--locked",
    "-q",
    "-p",
    "zeta-capsule",
    "--example",
    "preview",
    "--",
    temp,
    ...words,
  ]);
  for (const file of readdirSync(temp).filter((name) => name.endsWith(".bgra"))) {
    const [, name, size] = file.match(/^(.+)-(\d+x\d+)\.bgra$/);
    run("magick", [
      "-size",
      size,
      "-depth",
      "8",
      "bgra:" + file,
      "-define",
      "webp:lossless=true",
      name + ".webp",
    ]);
  }
  await captureGUI();
  mkdirSync(output, { recursive: true });
  for (const file of readdirSync(temp).filter((name) => name.endsWith(".webp"))) {
    copyFileSync(join(temp, file), join(output, file));
  }
  writeFileSync(join(root, "src/previews.json"), JSON.stringify({ tag, words }, null, 2) + "\n");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
