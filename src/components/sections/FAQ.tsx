"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import type { FaqItem } from "@/types/content";

export default function FAQ({ faqs }: { faqs: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <h2 className="mb-10 text-center font-serif text-3xl font-medium tracking-tight text-foreground sm:mb-16 sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>

        <div>
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b border-foreground/10 py-5 sm:py-6">
              <button
                onClick={() => toggle(faq.id)}
                aria-expanded={openId === faq.id}
                className="flex w-full items-start justify-between gap-4 text-left transition-colors duration-200 hover:text-copper"
              >
                <span className="font-serif text-lg leading-snug text-foreground sm:text-xl">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 text-copper">
                  {openId === faq.id ? (
                    <Minus className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </span>
              </button>

              {openId === faq.id && (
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
