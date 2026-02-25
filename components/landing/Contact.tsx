"use client";

// ============================================
// Contact.tsx
// Contact form + contact info.
// Form will be wired to an API route later.
// ============================================

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Wire this to /api/contact in the next phase
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT: Info */}
          <div>
            <span className="inline-block bg-red-50 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 border border-red-100">
              Get In Touch
            </span>
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              Let us get your school set up.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-10">
              Fill out the form and our team will reach out within one business
              day to walk you through a personalized demo.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { icon: "📧", label: "Email", value: "hello@jarvisschool.com" },
                { icon: "📞", label: "Phone / WhatsApp", value: "+233 XX XXX XXXX" },
                { icon: "📍", label: "Location", value: "Accra, Ghana" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-lg shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-gray-800">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm">
                  We will get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-700">School Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Greenfield Academy"
                      className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-700">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Agnes Owusu"
                      className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@school.com"
                    className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-700">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="+233 XX XXX XXXX"
                    className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-700">Number of Students</label>
                  <select className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors bg-white">
                    <option>Under 100</option>
                    <option>100 - 250</option>
                    <option>250 - 500</option>
                    <option>500+</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-700">Message (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your school..."
                    className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-red-100 mt-2"
                >
                  Send Message — We Reply Within 24hrs
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}