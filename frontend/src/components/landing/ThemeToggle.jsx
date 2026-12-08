
import {
  Sun,
  Moon,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {

  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      title={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="relative shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border border-brand-border bg-brand-card hover:border-brand-accent transition-colors duration-300"
    >

      {isDark ? (

        <Sun
          size={22}
          className="text-yellow-400"
        />

      ) : (

        <Moon
          size={22}
          className="text-slate-700"
        />

      )}

    </button>
  );
}

export default ThemeToggle;
