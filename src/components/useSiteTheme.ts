import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

// Each preview may override its own palette until the site theme changes again.
export function useSiteTheme() {
  const [theme, setTheme] = useState<Theme>();
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.classList.contains("dark") ? "dark" : "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return [theme, setTheme] as const;
}
