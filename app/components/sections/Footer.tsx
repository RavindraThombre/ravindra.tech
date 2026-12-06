import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container-width py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="#home" className="text-xl font-bold tracking-tight">
              Ravindra<span className="text-violet-500">.Tech</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--muted)]">
              Full-Stack Developer building modern web applications, scalable
              backend systems, and digital products.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[var(--muted)] transition hover:text-violet-500"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Lets Connect</h3>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Have an idea or opportunity? Lets connect and discuss it.
            </p>

            <div className="mt-4 flex gap-3">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] transition hover:border-violet-500 hover:text-violet-500"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/your-profile/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] transition hover:border-violet-500 hover:text-violet-500"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="mailto:your-email@example.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] transition hover:border-violet-500 hover:text-violet-500"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-center sm:flex-row">
          <p className="text-xs text-[var(--muted)]">
            © 2026 Ravindra. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)] transition hover:text-violet-500"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
