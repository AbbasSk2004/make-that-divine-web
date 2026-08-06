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
    <section id="process" className="w-full bg-ivory/20 py-32">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-20 text-center font-serif text-4xl font-medium tracking-tight text-foreground lg:text-5xl">
          Our Process
        </h2>

        <div className="space-y-20">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group relative flex items-start gap-12"
              style={{
                marginLeft: index % 2 === 0 ? "0" : "3rem",
              }}
            >
              <div className="flex-shrink-0">
                <span className="font-serif text-6xl font-medium text-copper/20 md:text-8xl">
                  {step.number}
                </span>
              </div>

              <div className="flex-1 pt-4">
                <h3 className="mb-3 font-serif text-2xl font-medium text-foreground lg:text-3xl">
                  {step.title}
                </h3>
                <p className="font-sans text-base leading-relaxed text-foreground/60 lg:text-lg">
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
