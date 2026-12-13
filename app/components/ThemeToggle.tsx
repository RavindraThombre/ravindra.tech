"use client";

import { useEffect, type MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "portfolio-theme";

/**
 * Light theme by default. Dark only when the visitor has chosen it before.
 * Switching plays a circular reveal from the button (where supported).
 */
export default function ThemeToggle() {
  // Sync the saved choice to <html> (no React state, so no extra renders)
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage blocked — stay light */
    }
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");

    const apply = () => {
      root.classList.toggle("dark", nextDark);
      try {
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
      } catch {
        /* ignore */
      }
    };

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }

    // Circular reveal that grows from the button
    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle theme"
      className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors hover:border-violet-500 hover:text-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {/* Moon shows in light mode, Sun in dark mode — they spin and swap */}
      <Moon
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0"
      />
      <Sun
        aria-hidden="true"
        className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100"
      />
    </button>
  );
}
