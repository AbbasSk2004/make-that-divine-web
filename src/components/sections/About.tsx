export default function About() {
  return (
    <section id="about" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-16 sm:px-6 md:grid-cols-2">
        {/* Left: founder image with offset decorative frame */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-3 -left-3 h-full w-full border border-taupe bg-transparent sm:-bottom-6 sm:-left-6" />
          <img
            src="https://picsum.photos/seed/founder/800/1000"
            alt="Founder of Make That Divine"
            className="relative w-full object-cover"
          />
        </div>

        {/* Right: story */}
        <div className="flex flex-col">
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl lg:text-5xl">
            Our Story &amp; Mission
          </h2>

          <p className="mt-6 font-sans text-sm leading-7 text-foreground/80 sm:mt-8 sm:text-base sm:leading-relaxed">
            Make That Divine was born from a simple belief: every great idea
            deserves to be heard clearly. We partner with podcasters, coaches,
            and personal brands to take the weight of production off their
            shoulders, so they can focus on what they do best showing up and
            sharing their voice.
          </p>
          <p className="mt-5 font-sans text-sm leading-7 text-foreground/80 sm:mt-6 sm:text-base sm:leading-relaxed">
            From raw files to polished episodes, we handle the details that turn
            a conversation into a growth engine. Our mission is to help you
            transform every episode into real business growth, building an
            audience that trusts you and a brand that lasts.
          </p>

          <p className="mt-9 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-copper sm:mt-12 sm:text-sm sm:tracking-[0.3em]">
            Make That Divine
          </p>
        </div>
      </div>
    </section>
  );
}
