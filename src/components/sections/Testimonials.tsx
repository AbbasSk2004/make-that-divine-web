const testimonials = [
  {
    quote:
      "They took our messy recordings and turned them into a show we're genuinely proud of. The quality speaks for itself.",
    name: "Sarah Mitchell",
    podcast: "The Growth Mindset",
  },
  {
    quote:
      "Working with Make That Divine gave me back ten hours a week. My download numbers have never been higher.",
    name: "James Carter",
    podcast: "Business Breakthroughs",
  },
  {
    quote:
      "Every episode now feels like a premium production. Our audience noticed the difference immediately.",
    name: "Elena Rodriguez",
    podcast: "Creative Conversations",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-ivory py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-20 text-center font-serif text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
          What Our Clients Say
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="border-t-2 border-copper bg-white p-8"
            >
              <p className="font-serif text-lg italic leading-relaxed text-foreground/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-sans text-sm font-bold text-foreground">
                  {testimonial.name}
                </p>
                <p className="font-sans text-sm text-foreground/60">
                  {testimonial.podcast}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
