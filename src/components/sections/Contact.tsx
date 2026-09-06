"use client";

import { Check, TriangleAlert } from "lucide-react";
import { useState, type FormEvent } from "react";

import { sendMessage } from "@/api/public/messages";
import { apiErrorMessage } from "@/api/api";
import Magnet from "@/components/Magnet";
import type { SocialLinks } from "@/types/content";

const fieldClass =
  "border-b border-foreground/20 bg-transparent pb-3 font-sans text-base text-foreground placeholder:text-foreground/40 focus:border-copper focus:outline-none disabled:opacity-50";

const contactLinkClass =
  "block font-sans text-base text-foreground/70 transition-colors duration-200 hover:text-copper";

export default function Contact({ socialLinks }: { socialLinks: SocialLinks }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      await sendMessage(form);
      setForm({ name: "", email: "", message: "" });
      setIsSent(true);
    } catch (cause) {
      setError(apiErrorMessage(cause, "Your message could not be sent. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-taupe/10 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-16 sm:px-6 md:grid-cols-2">
        {/* Left: headline + contact details */}
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl italic leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Let&rsquo;s make your podcast easier to run and impossible to ignore.
          </h2>

          {/* Email, Instagram, and LinkedIn only — Facebook and TikTok stay in the footer. */}
          {(socialLinks.email || socialLinks.instagram || socialLinks.linkedin) && (
            <div className="mt-8 space-y-3 sm:mt-12">
              {socialLinks.email && (
                <a href={`mailto:${socialLinks.email}`} className={contactLinkClass}>
                  {socialLinks.email}
                </a>
              )}
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  Instagram
                </a>
              )}
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLinkClass}
                >
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right: minimal form, or the confirmation that replaces it */}
        {isSent ? (
          <div
            role="status"
            className="flex flex-col items-start border-l-2 border-copper bg-white/60 px-6 py-8 sm:px-8 sm:py-10"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-copper text-background">
              <Check className="h-5 w-5" />
            </span>
            <h3 className="mt-6 font-serif text-2xl italic text-foreground sm:text-3xl">
              Message received.
            </h3>
            <p className="mt-3 font-sans text-sm leading-7 text-foreground/70 sm:text-base">
              Thanks for reaching out — we read every message and will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={() => setIsSent(false)}
              className="mt-7 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-copper transition-colors hover:text-foreground"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-6 sm:gap-8">
            <input
              type="text"
              name="name"
              required
              maxLength={160}
              autoComplete="name"
              disabled={isSubmitting}
              placeholder="Your name"
              value={form.name}
              onChange={(event) => update("name")(event.target.value)}
              className={fieldClass}
            />
            <input
              type="email"
              name="email"
              required
              maxLength={320}
              autoComplete="email"
              disabled={isSubmitting}
              placeholder="Your email"
              value={form.email}
              onChange={(event) => update("email")(event.target.value)}
              className={fieldClass}
            />
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={4}
              disabled={isSubmitting}
              placeholder="Tell us about your podcast"
              value={form.message}
              onChange={(event) => update("message")(event.target.value)}
              className={`resize-none ${fieldClass}`}
            />

            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 font-sans text-sm leading-6 text-[#a84d42]"
              >
                <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            <div className="mt-4 self-start">
              <Magnet padding={80} magnetStrength={3}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2.5 bg-copper px-6 py-4 font-sans text-xs font-semibold uppercase tracking-wider text-background transition-colors duration-300 hover:bg-copper/90 disabled:cursor-not-allowed disabled:opacity-60 sm:px-8"
                >
                  {isSubmitting && (
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-background/40 border-t-background" />
                  )}
                  {isSubmitting ? "Sending" : "Send Message"}
                </button>
              </Magnet>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
