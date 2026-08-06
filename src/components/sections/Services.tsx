const services = [
  {
    title: "Podcast Management",
    description:
      "Full lifecycle support — from strategy and guest booking to distribution and growth analytics.",
  },
  {
    title: "Podcast Production",
    description:
      "Professional audio engineering, mixing, and mastering that makes every episode broadcast-ready.",
  },
  {
    title: "Video Podcast Editing",
    description:
      "Multi-camera editing, motion graphics, and YouTube optimization for video-first platforms.",
  },
  {
    title: "Content Repurposing",
    description:
      "Turn one episode into weeks of social content — clips, audiograms, blog posts, and newsletters.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-white py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-16 text-center font-serif text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
          Services
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="group border border-foreground/10 bg-light-gray/30 p-12 transition-all duration-300 hover:border-copper hover:shadow-sm"
            >
              <h3 className="mb-4 font-serif text-2xl font-medium text-foreground">
                {service.title}
              </h3>
              <p className="font-sans text-base leading-relaxed text-foreground/60">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
