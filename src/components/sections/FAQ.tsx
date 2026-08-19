"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How long does it take to produce an episode?",
    answer:
      "Most episodes are edited, mixed, and delivered within 3-5 business days. Rush delivery is available for an additional fee.",
  },
  {
    question: "What file formats do you accept?",
    answer:
      "We accept MP3, WAV, M4A, and most common audio formats. Upload securely through our client portal after booking.",
  },
  {
    question: "Do you offer content strategy or just editing?",
    answer:
      "We offer full-service support: editing, mixing, show notes, audiograms, and optional content repurposing for social media.",
  },
  {
    question: "Can I request revisions?",
    answer:
      "Yes. Every project includes one round of revisions. Additional revisions can be added as needed.",
  },
  {
    question: "What makes your service premium?",
    answer:
      "We combine technical excellence with editorial instinct. Every episode is treated like a broadcast-quality production, not a commodity.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <h2 className="mb-10 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-16 sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>

        <div>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-foreground/10 py-5 sm:py-6"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-start justify-between gap-4 text-left transition-colors duration-200 hover:text-copper"
              >
                <span className="font-serif text-lg leading-snug text-foreground sm:text-xl">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 text-copper">
                  {openIndex === index ? (
                    <Minus className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-4 font-sans text-sm leading-7 text-foreground/70 sm:text-base sm:leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
