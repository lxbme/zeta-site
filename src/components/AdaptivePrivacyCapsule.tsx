import { useEffect, useState } from "react";
import ZetaCapsule, { type CapsuleThemeId } from "./ZetaCapsule";

interface AdaptivePrivacyCapsuleProps {
  label: string;
  detail: string;
}

export default function AdaptivePrivacyCapsule({
  label,
  detail,
}: AdaptivePrivacyCapsuleProps) {
  const [isDark, setIsDark] = useState(false);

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

  const themeId: CapsuleThemeId = isDark ? "macos-dark" : "macos-light";
  return (
    <ZetaCapsule
      variant="privacy"
      themeId={themeId}
      label={label}
      detail={detail}
    />
  );
}
