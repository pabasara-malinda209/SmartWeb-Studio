"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type ThemeContextValue = {
  dark: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("smartweb-theme");
      const nextDark = saved !== "light";
      setDark(nextDark);
      document.documentElement.classList.toggle("light-mode", !nextDark);
      document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
    } catch {
      document.documentElement.classList.remove("light-mode");
      document.documentElement.style.colorScheme = "dark";
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setDark((current) => {
      const nextDark = !current;
      document.documentElement.classList.toggle("light-mode", !nextDark);
      document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
      try {
        window.localStorage.setItem("smartweb-theme", nextDark ? "dark" : "light");
      } catch {
        // Theme still works for this session when storage is unavailable.
      }
      return nextDark;
    });
  }, []);

  const value = useMemo(() => ({ dark, toggleTheme }), [dark, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
