import Image from "next/image";

import type { AboutContent } from "@/types/content";

export default function About({ about }: { about: AboutContent }) {
  return (
    <section id="about" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-16 sm:px-6 md:grid-cols-2">
        {/* Left: founder image with offset decorative frame */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-3 -left-3 h-full w-full border border-taupe bg-transparent sm:-bottom-6 sm:-left-6" />
          {/* Fixed 4:5 box — the image URL comes from the database, so its real
              dimensions are unknown at build time. Reserving the ratio the admin
              preview already uses is what keeps this section from shifting on load. */}
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={about.image}
              alt={about.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 448px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: story */}
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl">
            {about.title}
          </h2>

          <p className="mt-6 font-sans text-sm leading-7 text-foreground/80 sm:mt-8 sm:text-base sm:leading-relaxed">
            {about.story}
          </p>
          <p className="mt-5 font-sans text-sm leading-7 text-foreground/80 sm:mt-6 sm:text-base sm:leading-relaxed">
            {about.mission}
          </p>

          <p className="mt-9 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-copper sm:mt-12 sm:text-sm sm:tracking-[0.3em]">
            {about.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
