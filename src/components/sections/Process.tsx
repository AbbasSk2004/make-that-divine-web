import type { ProcessItem } from "@/types/content";

export default function Process({ steps }: { steps: ProcessItem[] }) {
  if (steps.length === 0) return null;

  return (
    <section id="process" className="w-full bg-ivory/20 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <h2 className="mb-12 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-20 sm:text-4xl lg:text-5xl">
          Our Process
        </h2>

        <div className="space-y-12 sm:space-y-20">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className="group relative flex items-start gap-4 sm:gap-12"
              style={{
                marginLeft: index % 2 === 0 ? "0" : undefined,
                paddingLeft: index % 2 === 0 ? undefined : "clamp(1.5rem, 10vw, 3rem)",
              }}
            >
              <div className="flex-shrink-0">
                {/* Step numbers follow the admin ordering, so they are derived, never stored. */}
                <span className="font-serif text-5xl font-medium text-copper/20 sm:text-6xl md:text-8xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex-1 pt-4">
                <h3 className="mb-2 font-serif text-xl font-medium text-foreground sm:mb-3 sm:text-2xl lg:text-3xl">
                  {step.title}
                </h3>
                <p className="font-sans text-sm leading-7 text-foreground/60 sm:text-base sm:leading-relaxed lg:text-lg">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
