import { useEffect } from "react";

/**
 * KAEC is a light-only site. This hook hard-locks the theme to "light".
 * The "dark" toggle is intentionally disabled — see mem://style/kaec-palette-unified.
 */
type Theme = "light";

export function useTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.classList.add("light");
    // Clear any legacy stored preference so it can never re-apply dark.
    try {
      localStorage.setItem("kaec-theme", "light");
    } catch {
      /* noop */
    }
  }, []);

  const theme: Theme = "light";
  const setTheme = (_: Theme) => {};
  const toggleTheme = () => {};

  return { theme, setTheme, toggleTheme };
}
