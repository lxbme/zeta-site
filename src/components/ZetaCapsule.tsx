import type { CSSProperties, ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, Lock, Sparkles, Zap } from "lucide-react";

export type CapsuleThemeId =
  | "macos-light"
  | "macos-dark"
  | "catppuccin-mocha"
  | "catppuccin-latte"
  | "tokyo-night";

export interface ZetaCapsuleTheme {
  id: CapsuleThemeId;
  label: string;
  isLight: boolean;
  fontSize: number;
  badgeFontSize: number;
  background: string;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  paddingY: number;
  itemGap: number;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  accentTextColor: string;
  semanticAccentColor: string;
  privacyAccentColor: string;
  keycapBg: string;
  keycapBorder: string;
  backdropGradient: string;
}

/**
 * Exact 1:1 color & geometry presets ported from `crates/zeta-core/src/theme.rs`
 * and `frontends/zeta-wayland/src/popup.rs`.
 */
export const ZETA_CAPSULE_THEMES: Record<CapsuleThemeId, ZetaCapsuleTheme> = {
  "macos-light": {
    id: "macos-light",
    label: "macos-light",
    isLight: true,
    fontSize: 14,
    badgeFontSize: 11,
    background: "#fffffffa",
    borderColor: "#d4d4d8cc",
    borderWidth: 0.85,
    borderRadius: 11,
    paddingY: 4,
    itemGap: 6,
    textColor: "#3a3a3c",
    mutedColor: "#8e8e93",
    accentColor: "#5085fb",
    accentTextColor: "#ffffff",
    semanticAccentColor: "#28cd41",
    privacyAccentColor: "#ff3b30",
    keycapBg: "#0000000a",
    keycapBorder: "#0000001a",
    backdropGradient:
      "radial-gradient(110% 100% at 15% 0%, #eaf1ff 0%, #f5f3ff 48%, #f2f5fa 100%)",
  },
  "macos-dark": {
    id: "macos-dark",
    label: "macos-dark",
    isLight: false,
    fontSize: 14,
    badgeFontSize: 11,
    background: "#262629f2",
    borderColor: "#ffffff22",
    borderWidth: 0.85,
    borderRadius: 11,
    paddingY: 4,
    itemGap: 6,
    textColor: "#f2f2f7",
    mutedColor: "#8e8e93",
    accentColor: "#5085fb",
    accentTextColor: "#ffffff",
    semanticAccentColor: "#30d158",
    privacyAccentColor: "#ff453a",
    keycapBg: "#ffffff14",
    keycapBorder: "#ffffff24",
    backdropGradient:
      "radial-gradient(110% 100% at 20% 0%, #1d263b 0%, #171824 55%, #12131a 100%)",
  },
  "catppuccin-mocha": {
    id: "catppuccin-mocha",
    label: "catppuccin-mocha",
    isLight: false,
    fontSize: 13.5,
    badgeFontSize: 10.5,
    background: "#1e1e2ef0",
    borderColor: "#45475acc",
    borderWidth: 1,
    borderRadius: 10,
    paddingY: 6,
    itemGap: 8,
    textColor: "#cdd6f4",
    mutedColor: "#9399b2",
    accentColor: "#89b4fa",
    accentTextColor: "#11111b",
    semanticAccentColor: "#a6e3a1",
    privacyAccentColor: "#f38ba8",
    keycapBg: "#313244e8",
    keycapBorder: "#585b70cc",
    backdropGradient:
      "radial-gradient(110% 100% at 20% 0%, #26253c 0%, #191827 55%, #11111b 100%)",
  },
  "catppuccin-latte": {
    id: "catppuccin-latte",
    label: "catppuccin-latte",
    isLight: true,
    fontSize: 13.5,
    badgeFontSize: 10.5,
    background: "#eff1f5f2",
    borderColor: "#bcc0ccdd",
    borderWidth: 1,
    borderRadius: 10,
    paddingY: 6,
    itemGap: 8,
    textColor: "#4c4f69",
    mutedColor: "#7c7f93",
    accentColor: "#1e66f5",
    accentTextColor: "#ffffff",
    semanticAccentColor: "#40a02b",
    privacyAccentColor: "#d20f39",
    keycapBg: "#dce0e8e6",
    keycapBorder: "#9ca0b099",
    backdropGradient:
      "radial-gradient(110% 100% at 15% 0%, #e4e9f5 0%, #eceef4 50%, #e5e8f0 100%)",
  },
  "tokyo-night": {
    id: "tokyo-night",
    label: "tokyo-night",
    isLight: false,
    fontSize: 13.5,
    badgeFontSize: 10.5,
    background: "#1a1b26f0",
    borderColor: "#414868cc",
    borderWidth: 1,
    borderRadius: 10,
    paddingY: 6,
    itemGap: 8,
    textColor: "#c0caf5",
    mutedColor: "#7aa2f7b0",
    accentColor: "#7aa2f7",
    accentTextColor: "#15161e",
    semanticAccentColor: "#9ece6a",
    privacyAccentColor: "#f7768e",
    keycapBg: "#292e42e6",
    keycapBorder: "#565f89aa",
    backdropGradient:
      "radial-gradient(110% 100% at 20% 0%, #1f2540 0%, #161824 55%, #10111a 100%)",
  },
};

export const CAPSULE_THEME_ORDER: CapsuleThemeId[] = [
  "macos-light",
  "macos-dark",
  "catppuccin-mocha",
  "catppuccin-latte",
  "tokyo-night",
];

function CapsuleKeycap({
  label,
  theme,
  onClick,
}: {
  label: string;
  theme: ZetaCapsuleTheme;
  onClick?: () => void;
}) {
  const style: CSSProperties = {
    backgroundColor: theme.keycapBg,
    border: `0.8px solid ${theme.keycapBorder}`,
    color: theme.textColor,
    borderRadius: 5,
    fontSize: Math.max(9.5, theme.badgeFontSize - 0.5),
    padding: "0 6.5px",
    height: 20,
  };

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex cursor-pointer items-center justify-center font-medium leading-none select-none transition-transform active:scale-95"
        style={style}
      >
        {label}
      </button>
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center font-medium leading-none select-none"
      style={style}
    >
      {label}
    </span>
  );
}

function IconBadge({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}) {
  const hex = color.slice(0, 7);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      style={{
        width: 20,
        height: 20,
        borderRadius: 5.5,
        backgroundColor: `${hex}22`,
        color: hex,
      }}
    >
      {children}
    </span>
  );
}

function VectorArrow({ color }: { color: string }) {
  return (
    <svg
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="none"
      className="shrink-0 opacity-85"
      aria-hidden="true"
    >
      <path
        d="M1.5 6H12.5M9.4 3.1L12.5 6L9.4 8.9"
        stroke={color.slice(0, 7)}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function panelShadow(isLight: boolean): string {
  return isLight
    ? "0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08), 0 10px 26px rgba(15,23,42,0.08)"
    : "0 1px 2px rgba(0,0,0,0.28), 0 6px 16px rgba(0,0,0,0.34), 0 14px 32px rgba(0,0,0,0.28)";
}

export interface CandidatesCapsuleProps {
  variant: "candidates";
  themeId: CapsuleThemeId;
  candidates: string[];
  selectedIndex: number;
  onSelect?: (index: number) => void;
  pageLabel?: string;
}

export interface StreamCapsuleProps {
  variant: "stream";
  themeId: CapsuleThemeId;
  committedText: string;
  altCandidate?: string;
  onTab?: () => void;
  onUndo?: () => void;
}

export interface SemanticCapsuleProps {
  variant: "semantic";
  themeId: CapsuleThemeId;
  oldText: string;
  newText: string;
  accepted?: boolean;
  onAction?: () => void;
}

export interface PrivacyCapsuleProps {
  variant: "privacy";
  themeId: CapsuleThemeId;
  label: string;
  detail?: string;
}

export type ZetaCapsuleProps =
  | CandidatesCapsuleProps
  | StreamCapsuleProps
  | SemanticCapsuleProps
  | PrivacyCapsuleProps;

/**
 * 1:1 faithful React mirror of Zeta's native Wayland Cairo/Pango popup (`popup.rs`).
 * Preserves macOS NSPanel concentric geometry (`outerRadius` 10-11px, `inset` 4-6px,
 * `innerRadius = outerRadius - inset`, 28px active pill inside 36px bar).
 */
export default function ZetaCapsule(props: ZetaCapsuleProps) {
  const theme = ZETA_CAPSULE_THEMES[props.themeId];
  const inset = Math.max(3.5, Math.min(6, theme.paddingY));
  const outerRadius = Math.max(8, Math.min(14, theme.borderRadius));
  const innerRadius = Math.max(5, outerRadius - inset);
  const bw = Math.max(0.85, theme.borderWidth);

  if (props.variant === "candidates") {
    return (
      <div
        className="inline-flex max-w-full items-center overflow-x-auto backdrop-blur-md transition-colors duration-200"
        style={{
          backgroundColor: theme.background,
          border: `${bw}px solid ${theme.borderColor}`,
          borderRadius: `${outerRadius}px`,
          padding: `${inset}px`,
          fontSize: `${theme.fontSize}px`,
          color: theme.textColor,
          gap: "3px",
          boxShadow: panelShadow(theme.isLight),
        }}
      >
        {props.candidates.map((cand, idx) => {
          const selected = idx === props.selectedIndex;
          return (
            <button
              key={`${cand}-${idx}`}
              type="button"
              onClick={() => props.onSelect?.(idx)}
              className="inline-flex h-[28px] cursor-pointer items-baseline gap-1 whitespace-nowrap px-2.5 transition-colors"
              style={
                selected
                  ? {
                      backgroundColor: theme.accentColor,
                      color: theme.accentTextColor,
                      borderRadius: `${innerRadius}px`,
                      lineHeight: "28px",
                    }
                  : {
                      backgroundColor: "transparent",
                      color: theme.textColor,
                      borderRadius: `${innerRadius}px`,
                      lineHeight: "28px",
                    }
              }
            >
              <span
                className="tabular-nums"
                style={{
                  fontSize: theme.badgeFontSize,
                  color: selected
                    ? `${theme.accentTextColor}e0`
                    : theme.mutedColor,
                }}
              >
                {idx + 1}
              </span>
              <span>{cand}</span>
            </button>
          );
        })}

        {props.pageLabel ? (
          <>
            <span
              className="mx-1 h-3 w-px shrink-0 opacity-75"
              style={{ backgroundColor: theme.borderColor }}
            />
            <span
              className="inline-flex h-[28px] shrink-0 items-center gap-0.5 pr-1 tabular-nums"
              style={{ color: theme.mutedColor, fontSize: theme.badgeFontSize }}
            >
              <ChevronLeft className="h-3 w-3 opacity-35" aria-hidden="true" />
              <span>{props.pageLabel}</span>
              <ChevronRight className="h-3 w-3 opacity-90" aria-hidden="true" />
            </span>
          </>
        ) : null}
      </div>
    );
  }

  const baseHintStyle: CSSProperties = {
    backgroundColor: theme.background,
    border: `${bw}px solid ${theme.borderColor}`,
    borderRadius: `${outerRadius}px`,
    padding: `${inset}px ${inset + 6}px`,
    fontSize: `${theme.fontSize}px`,
    color: theme.textColor,
    gap: `${Math.max(6, theme.itemGap)}px`,
    boxShadow: panelShadow(theme.isLight),
    minHeight: 36,
  };

  if (props.variant === "stream") {
    return (
      <div
        className="inline-flex max-w-full items-center overflow-x-auto whitespace-nowrap backdrop-blur-md transition-colors duration-200"
        style={baseHintStyle}
      >
        <IconBadge color={theme.accentColor}>
          <Zap className="h-3 w-3 fill-current" aria-hidden="true" />
        </IconBadge>
        <span className="font-medium leading-none">{props.committedText}</span>
        <span
          className="h-3.5 w-px opacity-75"
          style={{ backgroundColor: theme.borderColor }}
        />
        <CapsuleKeycap label="Tab" theme={theme} onClick={props.onTab} />
        {props.altCandidate ? (
          <span
            className="hidden leading-none sm:inline"
            style={{ color: theme.mutedColor, fontSize: theme.fontSize - 0.5 }}
          >
            {props.altCandidate}
          </span>
        ) : null}
        <CapsuleKeycap label="Alt ⌫" theme={theme} onClick={props.onUndo} />
      </div>
    );
  }

  if (props.variant === "semantic") {
    const rim = `${theme.semanticAccentColor.slice(0, 7)}80`;
    return (
      <div
        className="inline-flex max-w-full flex-wrap items-center backdrop-blur-md transition-colors duration-200"
        style={{
          ...baseHintStyle,
          border: `${bw}px solid ${rim}`,
        }}
      >
        <IconBadge color={theme.semanticAccentColor}>
          {props.accepted ? (
            <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
          ) : (
            <Sparkles className="h-3 w-3" aria-hidden="true" />
          )}
        </IconBadge>
        <span
          className="leading-none line-through opacity-75"
          style={{ color: theme.mutedColor }}
        >
          {props.oldText}
        </span>
        <VectorArrow color={theme.semanticAccentColor} />
        <span
          className="font-medium leading-none"
          style={{
            color: props.accepted ? theme.textColor : theme.semanticAccentColor,
          }}
        >
          {props.newText}
        </span>
        <span
          className="h-3.5 w-px opacity-75"
          style={{ backgroundColor: theme.borderColor }}
        />
        <CapsuleKeycap
          label={props.accepted ? "Alt ⌫" : "Alt ↵"}
          theme={theme}
          onClick={props.onAction}
        />
      </div>
    );
  }

  const privacyRim = `${theme.privacyAccentColor.slice(0, 7)}80`;
  return (
    <div
      className="inline-flex max-w-full flex-wrap items-center backdrop-blur-md transition-colors duration-200"
      style={{
        ...baseHintStyle,
        border: `${bw}px solid ${privacyRim}`,
      }}
    >
      <IconBadge color={theme.privacyAccentColor}>
        <Lock className="h-3 w-3" aria-hidden="true" />
      </IconBadge>
      <span
        className="font-medium leading-none"
        style={{ color: theme.privacyAccentColor }}
      >
        {props.label}
      </span>
      {props.detail ? (
        <>
          <span
            className="h-3.5 w-px opacity-75"
            style={{ backgroundColor: theme.borderColor }}
          />
          <span
            className="leading-none"
            style={{ color: theme.mutedColor, fontSize: theme.fontSize - 1 }}
          >
            {props.detail}
          </span>
        </>
      ) : null}
    </div>
  );
}
