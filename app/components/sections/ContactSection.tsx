"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

type FormStatus = "idle" | "loading" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status !== "idle") {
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send message.");
      }

      setStatus("success");
      setFeedback(result.message);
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

  const inputClasses =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[13px] text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] hover:border-violet-500/40 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10";

  const reveal = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-20 overflow-hidden py-12 pt-0 sm:py-14 lg:py-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-violet-500/[0.08] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-[110px]"
      />

      <div className="container-width">
        {/* Section heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
          }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-violet-500">
            <Sparkles size={13} />
            LET&apos;S CONNECT
          </div>

          <h2 className="text-[1.7rem] font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-3xl lg:text-[2.2rem]">
            Have an Idea?
            <br className="sm:hidden" />{" "}
            <span className="gradient-text">Let&apos;s Build It Together.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-7 text-[var(--muted)] sm:text-sm">
            Whether you need a full-stack application, a business website, or
            have an interesting collaboration in mind, I&apos;d love to hear
            about it.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-stretch gap-5 lg:grid-cols-5 lg:gap-6">
          {/* Contact information panel */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
            }}
            className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 lg:col-span-2"
          >
            {/* Panel glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-500/10 blur-[75px] transition-transform duration-700 group-hover:scale-125"
            />

            <div className="relative">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-500">
                Contact Details
              </span>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--foreground)] sm:text-2xl">
                Let&apos;s start a conversation.
              </h3>

              <p className="mt-3 text-[12px] leading-7 text-[var(--muted)] sm:text-[13px]">
                Have a project to discuss or looking for a developer to bring
                your ideas to life? Send me a message and share what you have in
                mind.
              </p>

              {/* Contact details */}
              <div className="mt-7 space-y-3">
                <a
                  href="mailto:ravindrathombre66@gmail.com"
                  className="group/item flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 transition-all duration-300 group-hover/item:bg-violet-600 group-hover/item:text-white">
                    <Mail size={18} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] text-[var(--muted)]">
                      Email Address
                    </span>
                    <span className="mt-1 block break-all text-[12px] font-semibold text-[var(--foreground)] transition-colors group-hover/item:text-violet-500 sm:text-[13px]">
                      ravindrathombre66@gmail.com
                    </span>
                  </span>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[var(--muted)] transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-violet-500"
                  />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <MapPin size={18} />
                  </span>

                  <span>
                    <span className="block text-[11px] text-[var(--muted)]">
                      Location
                    </span>
                    <span className="mt-1 block text-[13px] font-semibold text-[var(--foreground)]">
                      Pune, Maharashtra, India - 411028
                    </span>
                  </span>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <p className="text-[12px] font-semibold text-[var(--foreground)]">
                  Find me online
                </p>

                <div className="mt-4 flex gap-3">
                  <a
                    href="https://github.com/your-username"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-500 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
                  >
                    <FaGithub size={18} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/your-profile/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-500/20"
                  >
                    <FaLinkedin size={18} />
                  </a>
                </div>
              </div>

              {/* Bottom note */}
              <div className="mt-8 rounded-xl border border-violet-500/15 bg-gradient-to-r from-violet-500/[0.08] to-blue-500/[0.06] p-4">
                <div className="flex items-center gap-2 text-violet-500">
                  <Sparkles size={15} />
                  <span className="text-[12px] font-semibold">
                    Have something in mind?
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">
                  Share your requirements, goals, and ideas. Let&apos;s explore
                  how to turn them into a working solution.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact form panel */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
            className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 lg:col-span-3"
          >
            {/* Top accent */}
            <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-500">
                  Send a Message
                </span>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--foreground)]">
                  Tell me about your project.
                </h3>
                <p className="mt-2 text-[12px] leading-6 text-[var(--muted)]">
                  Fill out the form and share a few details.
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500 sm:flex">
                <Send size={20} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {/* Honeypot field */}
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

              {/* Name and email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-[12px] font-semibold text-[var(--foreground)]"
                  >
                    Your Name <span className="text-violet-500">*</span>
                  </label>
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
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[12px] font-semibold text-[var(--foreground)]"
                  >
                    Email Address <span className="text-violet-500">*</span>
                  </label>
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
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-[12px] font-semibold text-[var(--foreground)]"
                >
                  Subject <span className="text-violet-500">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  maxLength={150}
                  placeholder="What would you like to discuss?"
                  className={inputClasses}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-[12px] font-semibold text-[var(--foreground)]"
                >
                  Your Message <span className="text-violet-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  maxLength={5000}
                  rows={5}
                  placeholder="Tell me about your project, goals, timeline, or requirements..."
                  className={`${inputClasses} min-h-[130px] resize-y`}
                />
                <p className="mt-1.5 text-right text-[10px] text-[var(--muted)]">
                  {form.message.length}/5000
                </p>
              </div>

              {/* Feedback */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2 rounded-xl border p-3 text-[12px] ${
                    status === "success"
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600"
                      : "border-red-500/20 bg-red-500/10 text-red-500"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              {/* Submit */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[10px] leading-5 text-[var(--muted)]">
                  Your information will only be used to respond to your enquiry.
                </p>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-[12px] font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          className="mt-9 text-center text-[11px] text-[var(--muted)]"
        >
          <span className="font-medium text-[var(--foreground)]">
            Ravindra.Tech
          </span>{" "}
          <span className="mx-1 text-violet-500">✦</span>
          Building useful digital experiences.
        </motion.p>
      </div>
    </section>
  );
}
