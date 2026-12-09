import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Mail,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/your-username",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/your-profile/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:ravindrathombre66@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-64 w-64 rounded-full bg-blue-500/[0.06] blur-[100px]"
      />

      <div className="container-width">
        {/* Main footer */}
        <div className="grid gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              href="#home"
              aria-label="Ravindra Tech - Back to home"
              className="group inline-flex items-center gap-2"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <Code2 size={21} />
              </span>

              <span className="text-xl font-extrabold tracking-tight text-[var(--foreground)]">
                Ravindra<span className="gradient-text">.Tech</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-[13px] leading-7 text-[var(--muted)]">
              Full-Stack Developer creating modern web applications, scalable
              backend solutions, and meaningful digital products. Turning ideas
              into reliable software experiences.
            </p>

            {/* Availability badge */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[11px] font-medium text-emerald-600">
                Open to freelance opportunities
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold text-[var(--foreground)]">
              Explore
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-[12px] text-[var(--muted)] transition-colors duration-200 hover:text-violet-500"
                >
                  <span className="h-1 w-1 rounded-full bg-violet-500/50 transition-all duration-200 group-hover:w-2 group-hover:bg-violet-500" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="lg:col-span-4">
            <h3 className="text-[13px] font-bold text-[var(--foreground)]">
              Let&apos;s Connect
            </h3>

            <p className="mt-5 max-w-xs text-[12px] leading-6 text-[var(--muted)]">
              Have a project idea or collaboration in mind? Let&apos;s create
              something valuable together.
            </p>

            <a
              href="mailto:ravindrathombre66@gmail.com"
              className="group mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-violet-500 transition-colors hover:text-blue-500"
            >
              <Mail size={15} />
              ravindrathombre66@gmail.com
              <ArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-600 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/[0.08] via-purple-500/[0.06] to-blue-500/[0.08] p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl"
          />

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-violet-500">
                <Sparkles size={15} />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  Have a project in mind?
                </span>
              </div>

              <h3 className="mt-2 text-base font-bold text-[var(--foreground)] sm:text-lg">
                Let&apos;s turn your idea into reality.
              </h3>

              <p className="mt-1 text-[11px] text-[var(--muted)]">
                Let&apos;s discuss your next digital project.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-[12px] font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30"
            >
              Start a Conversation
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] py-6 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-[var(--muted)]">
            © 2026{" "}
            <span className="font-semibold text-[var(--foreground)]">
              Ravindra.Tech
            </span>
            . All rights reserved.
          </p>

          <p className="text-[11px] text-[var(--muted)]">
            Designed & built with{" "}
            <span className="font-semibold text-violet-500">passion</span>.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[11px] font-semibold text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:text-violet-500"
          >
            Back to top
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
