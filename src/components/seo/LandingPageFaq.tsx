"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface LandingPageFaqProps {
  faqs: FAQItem[];
}

export function LandingPageFaq({ faqs }: LandingPageFaqProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, i) => {
        const isOpen = openFaqIndex === i;
        return (
          <div
            key={i}
            className="rounded-2xl bg-[#120D09] border border-[#271C12] overflow-hidden transition-colors"
          >
            <button
              onClick={() => setOpenFaqIndex(isOpen ? null : i)}
              className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 group"
            >
              <span className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[var(--color-brand-gold)] transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[var(--color-brand-gold)] shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 text-xs sm:text-sm text-gray-300 leading-relaxed font-light border-t border-[#1C140D]">
                <p className="pt-3">{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
