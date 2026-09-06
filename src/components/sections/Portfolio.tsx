"use client";

import TiltedCard from "@/components/TiltedCard";
import type { PortfolioItem } from "@/types/content";

export default function Portfolio({ items }: { items: PortfolioItem[] }) {
  if (items.length === 0) return null;

  return (
    <section id="portfolio" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="mb-12 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-20 sm:text-4xl lg:text-5xl">
          Portfolio
        </h2>

        <div className="grid gap-12 sm:gap-16 md:grid-cols-2 md:gap-20">
          {items.map((item) => {
            const card = (
              <>
                <TiltedCard
                  imageSrc={item.image}
                  altText={item.imageAlt || `${item.title} podcast cover`}
                  containerHeight="min(400px, 92vw)"
                  containerWidth="100%"
                  imageHeight="min(350px, 78vw)"
                  imageWidth="min(280px, 62vw)"
                  imageSizes="(max-width: 640px) 62vw, 280px"
                  scaleOnHover={1.08}
                  rotateAmplitude={12}
                  showMobileWarning={false}
                  showTooltip={false}
                />
                <div className="mt-6 text-center">
                  <h3 className="font-sans text-base font-bold text-foreground sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm text-foreground/60">{item.result}</p>
                </div>
              </>
            );

            // Projects only become clickable once the admin adds a destination.
            return item.projectUrl.trim() ? (
              <a
                key={item.id}
                href={item.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center transition-opacity duration-300 hover:opacity-90"
              >
                {card}
              </a>
            ) : (
              <div key={item.id} className="flex flex-col items-center">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
