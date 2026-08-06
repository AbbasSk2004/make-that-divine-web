export default function About() {
  return (
    <section id="about" className="w-full bg-white py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        {/* Left: founder image with offset decorative frame */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-6 -left-6 h-full w-full border border-taupe bg-transparent" />
          <img
            src="https://picsum.photos/seed/founder/800/1000"
            alt="Founder of Make That Divine"
            className="relative w-full object-cover"
          />
        </div>

        {/* Right: story */}
        <div className="flex flex-col">
          <h2 className="font-serif text-4xl text-foreground lg:text-5xl">
            Our Story &amp; Mission
          </h2>

          <p className="mt-8 font-sans text-base leading-relaxed text-foreground/80">
            Make That Divine was born from a simple belief: every great idea
            deserves to be heard clearly. We partner with podcasters, coaches,
            and personal brands to take the weight of production off their
            shoulders, so they can focus on what they do best showing up and
            sharing their voice.
          </p>
          <p className="mt-6 font-sans text-base leading-relaxed text-foreground/80">
            From raw files to polished episodes, we handle the details that turn
            a conversation into a growth engine. Our mission is to help you
            transform every episode into real business growth, building an
            audience that trusts you and a brand that lasts.
          </p>

          <p className="mt-12 font-sans text-sm font-semibold uppercase tracking-[0.3em] text-copper">
            Make That Divine
          </p>
        </div>
      </div>
    </section>
  );
}
