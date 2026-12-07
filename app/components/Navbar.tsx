"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, Code2, ChevronRight } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav aria-label="Main navigation" className="container-width mx-auto">
        <div
          className="relative flex h-[68px] items-center justify-between
          rounded-2xl border border-[var(--border)]
          bg-[var(--background)]/85 px-4 shadow-lg
          shadow-black/[0.03] backdrop-blur-2xl
          transition-all duration-300 sm:px-6"
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="Ravindra Tech - Home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span
              className="flex h-10 w-10 items-center justify-center
              rounded-xl bg-gradient-to-br from-violet-600
              to-blue-500 text-white shadow-md
              shadow-violet-500/20 transition-transform
              duration-300 group-hover:scale-105"
            >
              <Code2 size={21} strokeWidth={2.5} />
            </span>

            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-[var(--foreground)]">Ravindra</span>
              <span
                className="bg-gradient-to-r from-violet-500
                to-cyan-500 bg-clip-text text-transparent"
              >
                .Tech
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2 text-[13px]
                font-semibold text-[var(--muted)]
                transition-all duration-200
                hover:bg-[var(--surface)]
                hover:text-violet-500"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <ThemeToggle />

            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-xl
              bg-gradient-to-r from-violet-600 to-indigo-600
              px-4 py-2.5 text-sm font-bold text-white
              shadow-md shadow-violet-500/20
              transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-lg
              hover:shadow-violet-500/30 sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight size={16} />
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center
              justify-center rounded-xl border
              border-[var(--border)] text-[var(--foreground)]
              transition-all duration-200
              hover:border-violet-500 hover:text-violet-500
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-violet-500
              xl:hidden"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-navigation"
          className={`overflow-hidden transition-all duration-300
          ease-in-out xl:hidden ${
            mobileOpen
              ? "mt-3 max-h-[520px] opacity-100"
              : "pointer-events-none mt-0 max-h-0 opacity-0"
          }`}
        >
          <div
            className="rounded-2xl border border-[var(--border)]
            bg-[var(--background)]/95 p-3 shadow-xl
            shadow-black/10 backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between px-3 py-2">
              <div>
                <p className="text-sm font-bold text-[var(--foreground)]">
                  Navigation
                </p>
                <p className="text-xs text-[var(--muted)]">
                  Explore Ravindra.Tech
                </p>
              </div>

              <span
                className="rounded-lg bg-violet-500/10 px-2.5 py-1
              text-xs font-semibold text-violet-500"
              >
                Portfolio
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  tabIndex={mobileOpen ? 0 : -1}
                  className="group flex items-center justify-between
                  rounded-xl px-3 py-3 text-sm font-semibold
                  text-[var(--foreground)] transition-all
                  duration-200 hover:bg-violet-500/10
                  hover:text-violet-500"
                >
                  {link.label}

                  <ChevronRight
                    size={15}
                    className="text-[var(--muted)]
                    transition-transform duration-200
                    group-hover:translate-x-1
                    group-hover:text-violet-500"
                  />
                </a>
              ))}
            </div>

            <a
              href="#contact"
              onClick={closeMenu}
              tabIndex={mobileOpen ? 0 : -1}
              className="mt-3 flex w-full items-center
              justify-center gap-2 rounded-xl
              bg-gradient-to-r from-violet-600 to-indigo-600
              px-4 py-3 text-sm font-bold text-white
              transition-all hover:opacity-90"
            >
              Let&apos;s Talk
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
