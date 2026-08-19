"use client";

import Magnet from "@/components/Magnet";

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-taupe/10 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-16 sm:px-6 md:grid-cols-2">
        {/* Left: headline + contact details */}
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl italic leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Let&rsquo;s make your podcast easier to run and impossible to ignore.
          </h2>

          <div className="mt-8 space-y-3 sm:mt-12">
            <a
              href="mailto:hello@makethatdivine.com"
              className="block font-sans text-base text-foreground/70 transition-colors duration-200 hover:text-copper"
            >
              hello@makethatdivine.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-sans text-base text-foreground/70 transition-colors duration-200 hover:text-copper"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-sans text-base text-foreground/70 transition-colors duration-200 hover:text-copper"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right: minimal form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-6 sm:gap-8"
        >
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="border-b border-foreground/20 bg-transparent pb-3 font-sans text-base text-foreground placeholder:text-foreground/40 focus:border-copper focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            className="border-b border-foreground/20 bg-transparent pb-3 font-sans text-base text-foreground placeholder:text-foreground/40 focus:border-copper focus:outline-none"
          />
          <textarea
            name="message"
            placeholder="Tell us about your podcast"
            rows={4}
            className="resize-none border-b border-foreground/20 bg-transparent pb-3 font-sans text-base text-foreground placeholder:text-foreground/40 focus:border-copper focus:outline-none"
          />

          <div className="mt-4 self-start">
            <Magnet padding={80} magnetStrength={3}>
              <button
                type="submit"
                className="bg-copper px-6 py-4 font-sans text-xs font-semibold uppercase tracking-wider text-background transition-colors duration-300 hover:bg-copper/90 sm:px-8"
              >
                Send Message
              </button>
            </Magnet>
          </div>
        </form>
      </div>
    </section>
  );
}
