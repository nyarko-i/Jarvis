"use client";

// ============================================
// FAQ.tsx
// Accordion-style FAQ section.
// Uses React state to open/close each item.
// ============================================

import { useState } from "react";

const faqs = [
  {
    q: "How is each school's data kept private?",
    a: "Every school on Jarvis has a completely isolated data environment. Your school's data is separated using a unique school ID, and no school can ever access another's records. All data is encrypted at rest and in transit.",
  },
  {
    q: "Can I use my own grading system?",
    a: "Yes. School admins can fully configure their grading scale, score weightings (class test, assignment, exam percentages), and remark thresholds to match their existing system exactly.",
  },
  {
    q: "Do parents need to be tech-savvy to use the portal?",
    a: "Not at all. Parents receive a login link via SMS or email, tap it, and immediately see their child's information. No app download required.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "You own your data. If you cancel, we give you a full export of all your school data in standard formats. Your data is retained for 90 days after cancellation before permanent deletion.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — every plan includes a 30-day free trial with full access to all features. No credit card required to start.",
  },
  {
    q: "Can Jarvis handle multiple campuses?",
    a: "Multi-campus support is available on our Enterprise plan. Each campus can be managed separately or together with a unified admin view.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-red-100">
            Common Questions
          </span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Got questions? We have answers.
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
            Everything you need to know before getting started with Jarvis.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border-2 rounded-2xl overflow-hidden transition-all duration-200 ${
                openIndex === i ? "border-red-200" : "border-gray-100 hover:border-gray-200"
              }`}
            >
              {/* Question button */}
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-white"
              >
                <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all duration-200 ${
                  openIndex === i
                    ? "bg-red-700 text-white rotate-45"
                    : "bg-red-50 text-red-700"
                }`}>
                  +
                </span>
              </button>

              {/* Answer */}
              {openIndex === i && (
                <div className="px-6 pb-5 bg-white">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}