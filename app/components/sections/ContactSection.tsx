"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  blurUp,
  Depth,
  ease,
  flipUp,
  Magnetic,
  Section,
  stagger,
  TiltCard,
  useReveal,
} from "../MotionKit";

/* ------------------------------------------------------------------ */
/*  Content                                                           */
/* ------------------------------------------------------------------ */

const contact = {
  email: "ravindrathombre66@gmail.com",
  location: "Pune, Maharashtra, India",
  timeZone: "Asia/Kolkata",
  github: "https://github.com/RavindraThombre",
  linkedin: "https://www.linkedin.com/in/ravindra-thombre-3823371ba/",
};

type FormStatus = "idle" | "loading" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "", // honeypot
};

/* ------------------------------------------------------------------ */

export default function ContactSection() {
  const reduce = useReducedMotion();
  const reveal = useReveal(0.2);

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send message.");
      }

      setStatus("success");
      setFeedback(result.message || "Thanks! Your message has been sent.");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const sent = status === "success";

  return (
    <Section id="contact" className="pb-12 pt-10 sm:pb-16 sm:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-32 -z-20 h-96 w-96 rounded-full bg-violet-500/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 bottom-0 -z-20 h-96 w-96 rounded-full bg-sky-500/[0.06] blur-[120px]"
      />

      <div className="container-width mx-auto">
        {/* ---------------- Header ---------------- */}
        <motion.div
          variants={stagger(0.09)}
          {...reveal}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <motion.p
              variants={blurUp}
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500"
            >
              <span aria-hidden="true" className="h-px w-8 bg-violet-500/60" />
              Contact
            </motion.p>
            <motion.h2
              variants={flipUp}
              style={{ transformOrigin: "50% 100%" }}
              className="mt-5 max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]"
            >
              Have an idea?{" "}
              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                Let&apos;s build it together.
              </span>
            </motion.h2>
          </div>
          <motion.p
            variants={blurUp}
            className="max-w-md text-[15px] leading-7 text-[var(--muted)]"
          >
            Whether it&apos;s a full-time role, a product to build or a
            collaboration, I&apos;d love to hear about it.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* ---------------- LEFT: contact card ---------------- */}
          <motion.div
            variants={flipUp}
            {...reveal}
            style={{ transformOrigin: "50% 100%" }}
          >
            <TiltCard
              max={5}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-xl shadow-black/[0.04] transition-[border-color] duration-300 hover:border-violet-500/40"
            >
              <div className="p-6 sm:p-8">
                {/* Availability */}
                <Depth z={20}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] py-1.5 pl-2.5 pr-3.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      {!reduce && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                      )}
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Open to new opportunities
                  </span>
                </Depth>

                <Depth z={30} className="mt-6">
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                    Let&apos;s start a conversation.
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    Send a message with a few details about what you have in
                    mind and I&apos;ll get back to you.
                  </p>
                </Depth>

                {/* Details */}
                <Depth z={24} className="mt-7 space-y-3">
                  <EmailRow email={contact.email} />
                  <InfoRow
                    icon={<MapPin size={17} aria-hidden="true" />}
                    label="Location"
                    value={contact.location}
                  />
                  <InfoRow
                    icon={<Clock size={17} aria-hidden="true" />}
                    label="Local time"
                    value={<LocalTime timeZone={contact.timeZone} />}
                  />
                </Depth>

                {/* Socials */}
                <Depth
                  z={18}
                  className="mt-7 flex items-center gap-3 border-t border-[var(--border)] pt-6"
                >
                  <span className="text-sm text-[var(--muted)]">
                    Find me on
                  </span>
                  <Magnetic strength={0.35}>
                    <SocialLink href={contact.github} label="GitHub profile">
                      <FaGithub size={18} />
                    </SocialLink>
                  </Magnetic>
                  <Magnetic strength={0.35}>
                    <SocialLink
                      href={contact.linkedin}
                      label="LinkedIn profile"
                    >
                      <FaLinkedin size={18} />
                    </SocialLink>
                  </Magnetic>
                </Depth>
              </div>
            </TiltCard>
          </motion.div>

          {/* ---------------- RIGHT: 3D flip card (form ⇄ success) ---------------- */}
          <motion.div
            variants={flipUp}
            {...reveal}
            className="[perspective:1600px]"
          >
            <motion.div
              className="relative grid [transform-style:preserve-3d]"
              animate={{ rotateY: sent ? 180 : 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.9, ease }}
            >
              {/* FRONT: form */}
              <div
                className="[grid-area:1/1] [backface-visibility:hidden]"
                aria-hidden={sent}
              >
                <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl shadow-black/[0.04] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-500">
                        Send a message
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                        Tell me what you&apos;re working on.
                      </h3>
                    </div>
                    <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-500 sm:grid">
                      <Send size={19} aria-hidden="true" />
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    {/* Honeypot */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                    >
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Your name" htmlFor="name">
                        <input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          maxLength={100}
                          autoComplete="name"
                          placeholder="John Doe"
                          className={inputClasses}
                          tabIndex={sent ? -1 : undefined}
                        />
                      </Field>
                      <Field label="Email address" htmlFor="email">
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          maxLength={254}
                          autoComplete="email"
                          placeholder="john@example.com"
                          className={inputClasses}
                          tabIndex={sent ? -1 : undefined}
                        />
                      </Field>
                    </div>

                    <Field label="Subject" htmlFor="subject">
                      <input
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        maxLength={150}
                        placeholder="Job opportunity, project, collaboration…"
                        className={inputClasses}
                        tabIndex={sent ? -1 : undefined}
                      />
                    </Field>

                    <Field
                      label="Message"
                      htmlFor="message"
                      hint={`${form.message.length}/5000`}
                    >
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        maxLength={5000}
                        rows={5}
                        placeholder="A few details about the role, project, goals or timeline…"
                        className={`${inputClasses} min-h-[140px] resize-y`}
                        tabIndex={sent ? -1 : undefined}
                      />
                    </Field>

                    <AnimatePresence>
                      {status === "error" && feedback && (
                        <motion.div
                          role="alert"
                          initial={{ opacity: 0, y: -6, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: "auto" }}
                          exit={{ opacity: 0, y: -6, height: 0 }}
                          className="flex items-start gap-2 overflow-hidden rounded-xl border border-rose-500/25 bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400"
                        >
                          <AlertCircle
                            size={17}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feedback}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-5 text-[var(--muted)]">
                        Your details are only used to reply to you.
                      </p>

                      <Magnetic strength={0.25}>
                        <button
                          type="submit"
                          disabled={status === "loading"}
                          tabIndex={sent ? -1 : undefined}
                          className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 ring-1 ring-inset ring-white/15 transition-shadow before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:shadow-xl hover:shadow-violet-600/35 hover:before:translate-x-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                        >
                          {status === "loading" ? (
                            <>
                              <Loader2
                                size={16}
                                className="relative animate-spin"
                                aria-hidden="true"
                              />
                              <span className="relative">Sending…</span>
                            </>
                          ) : (
                            <>
                              <span className="relative">Send message</span>
                              <ArrowRight
                                size={16}
                                aria-hidden="true"
                                className="relative transition-transform duration-300 group-hover:translate-x-1"
                              />
                            </>
                          )}
                        </button>
                      </Magnetic>
                    </div>
                  </form>
                </div>
              </div>

              {/* BACK: success */}
              <div
                className="[grid-area:1/1] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                aria-hidden={!sent}
              >
                <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-emerald-500/30 bg-[var(--surface)] p-8 text-center shadow-xl shadow-emerald-500/[0.06]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_50%_30%,rgba(16,185,129,0.12),transparent_60%)]"
                  />
                  <motion.span
                    className="relative grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                    initial={false}
                    animate={
                      sent
                        ? { scale: [0.4, 1.15, 1], rotate: [0, -10, 0] }
                        : { scale: 0.4 }
                    }
                    transition={{ delay: reduce ? 0 : 0.6, duration: 0.6 }}
                  >
                    <Check size={30} strokeWidth={3} aria-hidden="true" />
                  </motion.span>
                  <h3 className="relative mt-6 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                    Message sent!
                  </h3>
                  <p
                    className="relative mt-2 max-w-sm text-sm leading-7 text-[var(--muted)]"
                    role="status"
                    aria-live="polite"
                  >
                    {sent ? feedback : ""} I&apos;ll get back to you at the
                    email you shared.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setFeedback("");
                    }}
                    tabIndex={sent ? undefined : -1}
                    className="relative mt-8 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-violet-500/50 hover:text-violet-500"
                  >
                    <RotateCcw size={15} aria-hidden="true" />
                    Send another message
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pieces                                                            */
/* ------------------------------------------------------------------ */

const inputClasses =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] placeholder:opacity-70 hover:border-violet-500/40 focus:border-violet-500 focus:shadow-[0_0_0_4px_rgba(139,92,246,0.12)]";

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label
          htmlFor={htmlFor}
          className="text-xs font-semibold text-[var(--foreground)]"
        >
          {label} <span className="text-violet-500">*</span>
        </label>
        {hint && (
          <span className="font-mono text-[10px] text-[var(--muted)]">
            {hint}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function EmailRow({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  return (
    <div className="group/row flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 transition-colors hover:border-violet-500/40">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/10 text-violet-500 transition-colors group-hover/row:bg-violet-600 group-hover/row:text-white">
        <Mail size={17} aria-hidden="true" />
      </span>
      <a href={`mailto:${email}`} className="min-w-0 flex-1">
        <span className="block text-[11px] text-[var(--muted)]">Email</span>
        <span className="block truncate text-sm font-semibold text-[var(--foreground)] transition-colors group-hover/row:text-violet-500">
          {email}
        </span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[var(--muted)] transition-colors hover:bg-violet-500/10 hover:text-violet-500"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "done" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? (
              <Check
                size={16}
                className="text-emerald-500"
                aria-hidden="true"
              />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-500/10 text-sky-500">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] text-[var(--muted)]">{label}</span>
        <span className="block text-sm font-semibold text-[var(--foreground)]">
          {value}
        </span>
      </span>
    </div>
  );
}

/* Clock as an external store: ticks every 30s, value changes once per minute */
function subscribeClock(onChange: () => void) {
  const t = setInterval(onChange, 30_000);
  return () => clearInterval(t);
}
const getMinute = () => Math.floor(Date.now() / 60_000); // stable within a minute
const getServerMinute = () => null; // nothing on the server → no hydration mismatch

/** Live clock in your time zone. */
function LocalTime({ timeZone }: { timeZone: string }) {
  const minute = useSyncExternalStore(
    subscribeClock,
    getMinute,
    getServerMinute,
  );

  if (minute === null) return <span className="opacity-50">—</span>;

  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(minute * 60_000));

  return <span>{time} IST</span>;
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--border)] bg-[var(--background)] !text-[var(--muted)] transition-colors hover:border-violet-500/60 hover:bg-violet-500 hover:!text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {children}
    </a>
  );
}
