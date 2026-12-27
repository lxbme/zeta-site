import { FlashoverGradient as DarkGradient } from "./flashover-gradient";
import { FlashoverGradient as LightGradient } from "./flashover-gradient-light";
import { useSiteTheme } from "./useSiteTheme";

export default function HeroGradient() {
  const [theme] = useSiteTheme();
  // Use the CSS background until the saved theme is known, then mount just one canvas.
  if (!theme) return null;
  const FlashoverGradient = theme === "dark" ? DarkGradient : LightGradient;
  return <FlashoverGradient style={{ position: "absolute", inset: 0 }} />;
}
