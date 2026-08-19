"use client";

import Aurora from "@/components/Aurora";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden">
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
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center px-5 py-20 text-center sm:px-6 sm:py-24 lg:py-28">
        <BlurText
          text="MAKE THAT DIVINE"
          animateBy="words"
          direction="top"
          delay={150}
          className="justify-center text-center font-sans text-[clamp(2.35rem,10vw,4.5rem)] font-bold uppercase leading-[0.98] tracking-tight text-foreground"
        />

        <p className="mt-5 max-w-[20rem] font-serif text-lg italic leading-snug text-foreground/70 sm:mt-4 sm:max-w-none sm:text-xl lg:text-2xl">
          Your Go-to Podcasting Help
        </p>

        <p className="mt-7 max-w-xl font-sans text-sm leading-7 text-foreground/60 sm:mt-8 sm:text-base sm:leading-relaxed">
          Helping podcasters, coaches, and creators produce high-quality
          podcasts. We turn every episode into real business growth.
        </p>

        <div className="mt-10 w-full sm:mt-14 sm:w-auto">
          <Magnet
            padding={100}
            magnetStrength={3}
            wrapperClassName="w-full sm:w-auto"
            innerClassName="w-full sm:w-auto"
          >
            <button
              type="button"
              className="w-full border border-foreground/20 px-5 py-4 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-copper hover:bg-copper hover:text-background sm:w-auto sm:px-8 sm:text-xs sm:tracking-[0.2em]"
            >
              Book a Discovery Call
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
