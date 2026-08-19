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
    <section id="services" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="mb-10 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-16 sm:text-4xl lg:text-5xl">
          Services
        </h2>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="group border border-foreground/10 bg-light-gray/30 p-7 transition-all duration-300 hover:border-copper hover:shadow-sm sm:p-10 lg:p-12"
            >
              <h3 className="mb-3 font-serif text-xl font-medium text-foreground sm:mb-4 sm:text-2xl">
                {service.title}
              </h3>
              <p className="font-sans text-sm leading-7 text-foreground/60 sm:text-base sm:leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
