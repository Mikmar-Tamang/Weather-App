import { useContext } from "react";
import { ThemeContext } from "./theme-context";

// Read the shared theme context in a component.
export function useTheme() {
  return useContext(ThemeContext);
}