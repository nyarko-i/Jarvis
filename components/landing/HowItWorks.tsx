// ============================================
// HowItWorks.tsx
// 4 steps showing how easy Jarvis is to set up.
// ============================================

const steps = [
  {
    number: "01",
    title: "Register Your School",
    desc: "Create your school account in minutes. Your isolated environment is ready immediately.",
  },
  {
    number: "02",
    title: "Add Students and Teachers",
    desc: "Import existing data or add manually. Admission numbers are generated automatically.",
  },
  {
    number: "03",
    title: "Configure Your Grading",
    desc: "Set your grading scale, score weights, terms, and classes to match your school exactly.",
  },
  {
    number: "04",
    title: "Go Live",
    desc: "Teachers enter scores. Parents receive access. Report cards generate themselves.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-red-100">
            Simple Process
          </span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Up and running in a day.
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
            We have made onboarding as simple as possible. Most schools go live within 24 hours.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

          {/* Connecting line — visible on large screens */}
          <div className="hidden lg:block absolute top-8 left-16 right-16 h-px bg-gradient-to-r from-gray-200 via-red-200 to-gray-200" />

          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center font-black text-lg mb-5 shadow-lg shadow-red-100 relative z-10">
                {step.number}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}