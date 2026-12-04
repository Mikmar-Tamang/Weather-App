import { useEffect, useState } from "react";
import { ThemeContext } from "./theme-context";

// Provide the saved theme and a theme toggle to child components.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Restore the saved theme, defaulting to light mode.
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // Apply the active theme and persist it for the next visit.
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Switch between light and dark themes.
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}