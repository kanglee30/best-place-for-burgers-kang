"use client";

import { GlobeIcon, MoonIcon, SunIcon } from "@/components/ui/icons";

type Theme = "light" | "dark" | "geocities";

// saved for next visit, read by theme script in layout.tsx
function saveTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}

export function ThemeToggle() {
  function toggleTheme() {
    const current = document.documentElement.dataset.theme;
    saveTheme(current === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="rounded-full p-2 hover:bg-border geo:hover:bg-text geo:hover:text-bg"
    >
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </button>
  );
}

/** turning it off goes back to the OS light/dark, like a first visit */
export function GeocitiesToggle() {
  function toggleTheme() {
    if (document.documentElement.dataset.theme === "geocities") {
      const osDark = matchMedia("(prefers-color-scheme: dark)").matches;
      saveTheme(osDark ? "dark" : "light");
    } else {
      saveTheme("geocities");
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Geocities theme"
      className="rounded-full p-2 hover:bg-border geo:bg-text geo:text-bg"
    >
      <GlobeIcon />
    </button>
  );
}
