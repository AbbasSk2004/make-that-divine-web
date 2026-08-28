import type { TestimonialItem } from "@/types/content";

export default function Testimonials({ testimonials }: { testimonials: TestimonialItem[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="w-full bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="mb-12 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-20 sm:text-4xl lg:text-5xl">
          What Our Clients Say
        </h2>

        <div className="grid gap-5 sm:gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.id}
              className="border-t-2 border-copper bg-white p-6 sm:p-8"
            >
              <p className="font-serif text-base italic leading-7 text-foreground/80 sm:text-lg sm:leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-sans text-sm font-bold text-foreground">
                  {testimonial.clientName}
                </p>
                <p className="font-sans text-sm text-foreground/60">{testimonial.company}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
