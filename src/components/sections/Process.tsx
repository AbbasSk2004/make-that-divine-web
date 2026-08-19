const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We learn your voice, audience, and goals.",
  },
  {
    number: "02",
    title: "Receive Files",
    description: "Secure upload via our client portal.",
  },
  {
    number: "03",
    title: "Edit",
    description: "Professional editing, mixing, and mastering.",
  },
  {
    number: "04",
    title: "Review",
    description: "You approve or request revisions.",
  },
  {
    number: "05",
    title: "Publish",
    description: "We distribute to all major platforms.",
  },
  {
    number: "06",
    title: "Repurpose",
    description: "Content clips and social assets delivered.",
  },
];

export default function Process() {
  return (
    <section id="process" className="w-full bg-ivory/20 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <h2 className="mb-12 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-20 sm:text-4xl lg:text-5xl">
          Our Process
        </h2>

        <div className="space-y-12 sm:space-y-20">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative flex items-start gap-4 sm:gap-12"
              style={{
                marginLeft: index % 2 === 0 ? "0" : undefined,
                paddingLeft: index % 2 === 0 ? undefined : "clamp(1.5rem, 10vw, 3rem)",
              }}
            >
              <div className="flex-shrink-0">
                <span className="font-serif text-5xl font-medium text-copper/20 sm:text-6xl md:text-8xl">
                  {step.number}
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
