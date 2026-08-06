"use client";

import Aurora from "@/components/Aurora";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center justify-center overflow-hidden">
      {/* Warm ambient studio lighting */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <Aurora
          colorStops={["#F5E2D8", "#FFFFFF", "#DCBDB2"]}
          amplitude={0.8}
          blend={0.7}
          speed={0.4}
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center px-6 py-24 text-center">
        <BlurText
          text="MAKE THAT DIVINE"
          animateBy="words"
          direction="top"
          delay={150}
          className="justify-center font-sans text-5xl font-bold uppercase tracking-tight text-foreground lg:text-7xl"
        />

        <p className="mt-4 font-serif text-xl italic text-foreground/70 lg:text-2xl">
          Your Go-to Podcasting Help
        </p>

        <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-foreground/60">
          Helping podcasters, coaches, and creators produce high-quality
          podcasts. We turn every episode into real business growth.
        </p>

        <div className="mt-14">
          <Magnet padding={100} magnetStrength={3}>
            <button
              type="button"
              className="border border-foreground/20 px-8 py-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-copper hover:bg-copper hover:text-background"
            >
              Book a Discovery Call
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
