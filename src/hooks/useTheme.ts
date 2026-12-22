import { useEffect, useState } from "react";

export type ThemePreference = "light" | "dark" | "system";

const storageKey = "fc-submarine-theme";

function readStoredPreference(): ThemePreference {
  try {
    const storedPreference = window.localStorage.getItem(storageKey);
    if (
      storedPreference === "light" ||
      storedPreference === "dark" ||
      storedPreference === "system"
    ) {
      return storedPreference;
    }
  } catch (error) {
    console.error("無法讀取主題設定。", error);
  }
  return "system";
}

export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(readStoredPreference);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function applyTheme() {
      const isDark =
        preference === "dark" || (preference === "system" && mediaQuery.matches);
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    }

    applyTheme();
    mediaQuery.addEventListener("change", applyTheme);
    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [preference]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, preference);
    } catch (error) {
      console.error("無法儲存主題設定。", error);
    }
  }, [preference]);

  return { preference, setPreference };
}
