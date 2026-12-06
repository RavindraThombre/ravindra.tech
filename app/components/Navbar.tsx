"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Products", href: "#products" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b
      border-[var(--border)] bg-[var(--background)]/85
      backdrop-blur-xl"
    >
      <nav
        className="container-width flex h-[76px]
        items-center justify-between"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight"
        >
          Ravindra<span className="text-violet-500">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--muted)]
                transition-colors hover:text-violet-500"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full
              bg-violet-600 px-5 py-2.5 text-sm font-semibold
              text-white transition-all hover:bg-violet-700
              sm:inline-flex"
          >
            Lets Talk
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center
              justify-center rounded-lg border
              border-[var(--border)] lg:hidden"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div
          className="border-t border-[var(--border)]
          bg-[var(--background)] px-5 py-5 lg:hidden"
        >
          <div className="container-width flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm
                  font-medium text-[var(--foreground)]
                  transition-colors hover:bg-[var(--surface)]
                  hover:text-violet-500"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
