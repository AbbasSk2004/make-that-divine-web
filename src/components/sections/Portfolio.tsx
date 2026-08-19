"use client";

import TiltedCard from "@/components/TiltedCard";

const portfolioItems = [
  {
    name: "The Growth Mindset",
    result: "Top 100 Apple Podcasts",
    image: "https://picsum.photos/seed/podcast1/600/800",
  },
  {
    name: "Business Breakthroughs",
    result: "500K+ downloads in 6 months",
    image: "https://picsum.photos/seed/podcast2/600/800",
  },
  {
    name: "Creative Conversations",
    result: "Featured in Spotify Editorial",
    image: "https://picsum.photos/seed/podcast3/600/800",
  },
  {
    name: "The Authority Show",
    result: "30% month-over-month growth",
    image: "https://picsum.photos/seed/podcast4/600/800",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="mb-12 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-20 sm:text-4xl lg:text-5xl">
          Portfolio
        </h2>

        <div className="grid gap-12 sm:gap-16 md:grid-cols-2 md:gap-20">
          {portfolioItems.map((item) => (
            <div key={item.name} className="flex flex-col items-center">
              <TiltedCard
                imageSrc={item.image}
                altText={`${item.name} podcast cover`}
                containerHeight="min(400px, 92vw)"
                containerWidth="100%"
                imageHeight="min(350px, 78vw)"
                imageWidth="min(280px, 62vw)"
                scaleOnHover={1.08}
                rotateAmplitude={12}
                showMobileWarning={false}
                showTooltip={false}
              />
              <div className="mt-6 text-center">
                <h3 className="font-sans text-base font-bold text-foreground sm:text-lg">
                  {item.name}
                </h3>
                <p className="mt-1 font-sans text-sm text-foreground/60">
                  {item.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
