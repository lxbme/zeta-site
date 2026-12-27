import type { Locale } from "./content";

export const platforms = ["windows", "hyprland", "sway", "niri", "arch-linux"] as const;
export type Platform = (typeof platforms)[number];

export const platformNames: Record<Platform, string> = {
  windows: "Windows x64",
  hyprland: "Hyprland",
  sway: "Sway",
  niri: "Niri",
  "arch-linux": "Arch Linux",
};

export function localPath(locale: Locale, path = "/") {
  return locale === "zh" ? `/zh${path}` : path;
}

export function alternatePath(locale: Locale, path: string) {
  return localPath(locale === "zh" ? "en" : "zh", path);
}
