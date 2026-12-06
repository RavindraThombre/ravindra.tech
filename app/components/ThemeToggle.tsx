"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    const shouldUseDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    // Synchronize with the DOM directly.
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");

    const nextTheme = !isDark;

    document.documentElement.classList.toggle("dark", nextTheme);

    localStorage.setItem("portfolio-theme", nextTheme ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="flex h-10 w-10 items-center justify-center
        rounded-full border border-[var(--border)]
        bg-[var(--surface)] text-[var(--foreground)]
        transition-all hover:border-violet-500
        hover:text-violet-500"
    >
      {/* Light mode icon */}
      <Moon className="h-[19px] w-[19px] dark:hidden" />

      {/* Dark mode icon */}
      <Sun className="hidden h-[19px] w-[19px] dark:block" />
    </button>
  );
}
