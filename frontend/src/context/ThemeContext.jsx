
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
} from "react";

// Create Theme Context
const ThemeContext = createContext(null);

// Read Saved Theme
function getInitialPreference() {
  try {
    const savedTheme =
      localStorage.getItem("agri-connect-theme");

    if (
      savedTheme === "dark" ||
      savedTheme === "light" ||
      savedTheme === "system"
    ) {
      return savedTheme;
    }
  } catch {
    // Storage may be unavailable.
  }

  return "system";
}

// Detect System Theme
function getSystemTheme() {
  return window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches
    ? "dark"
    : "light";
}

// Theme Provider
export function ThemeProvider({ children }) {

  const [preference, setPreference] =
    useState(getInitialPreference);

  const [systemTheme, setSystemTheme] =
    useState(getSystemTheme);

  // Determine the Active Theme
  const theme =
    preference === "system"
      ? systemTheme
      : preference;

  // Listen for Operating System Theme Changes
  useEffect(() => {

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleSystemThemeChange = (event) => {
      setSystemTheme(
        event.matches ? "dark" : "light"
      );
    };

    mediaQuery.addEventListener(
      "change",
      handleSystemThemeChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };

  }, []);

  // Apply Theme to HTML
  useLayoutEffect(() => {

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

  }, [theme]);

  // Save Theme Preference
  useEffect(() => {

    try {
      localStorage.setItem(
        "agri-connect-theme",
        preference
      );
    } catch {
      // Theme still works without persistence.
    }

  }, [preference]);

  // Toggle Between Dark and Light
  const toggleTheme = () => {

    setPreference(
      theme === "dark" ? "light" : "dark"
    );

  };

  // Set a Specific Theme Preference
  const setTheme = (newTheme) => {

    if (
      ["light", "dark", "system"].includes(newTheme)
    ) {
      setPreference(newTheme);
    }

  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        preference,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Custom Hook
export function useTheme() {

  const context = useContext(ThemeContext);

  if (!context) {

    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );

  }

  return context;
}
