// ============================================
// Pricing.tsx
// Three pricing tiers — Starter, Growth, Enterprise.
// Growth is highlighted as most popular.
// ============================================

const plans = [
  {
    name: "Starter",
    price: "199",
    period: "per month",
    description: "Perfect for small schools just getting started.",
    features: [
      { text: "Up to 150 students", included: true },
      { text: "Results management", included: true },
      { text: "Report card generation", included: true },
      { text: "Parent portal", included: true },
      { text: "Attendance tracking", included: true },
      { text: "Fees management", included: false },
      { text: "Priority support", included: false },
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "399",
    period: "per month",
    description: "Most popular for growing schools.",
    features: [
      { text: "Up to 500 students", included: true },
      { text: "Results management", included: true },
      { text: "Report card generation", included: true },
      { text: "Parent portal", included: true },
      { text: "Attendance tracking", included: true },
      { text: "Fees management", included: true },
      { text: "Priority email support", included: true },
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    price: null,
    period: "custom pricing",
    description: "For school groups and multi-campus institutions.",
    features: [
      { text: "Unlimited students", included: true },
      { text: "All Growth features", included: true },
      { text: "Multi-campus support", included: true },
      { text: "Custom grading system", included: true },
      { text: "Dedicated account manager", included: true },
      { text: "API access", included: true },
      { text: "Custom integrations", included: true },
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-red-100">
            Simple Pricing
          </span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Transparent plans for every school.
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
            No hidden fees. No setup costs. Cancel anytime.
            All plans include a 30-day free trial.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-200 ${
                plan.popular
                  ? "border-red-700 shadow-xl shadow-red-50 scale-105"
                  : "border-gray-100 shadow-sm hover:shadow-md"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-700 text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                {plan.name}
              </p>

              <div className="mb-1">
                {plan.price ? (
                  <p className="text-4xl font-black text-gray-900">
                    <span className="text-xl font-bold">GH₵</span>{plan.price}
                  </p>
                ) : (
                  <p className="text-3xl font-black text-gray-900">Custom</p>
                )}
              </div>
              <p className="text-xs text-gray-400 mb-2">{plan.period}</p>
              <p className="text-sm text-gray-500 mb-6">{plan.description}</p>

              <div className="h-px bg-gray-100 mb-6" />

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f.text} className="flex items-center gap-3 text-sm">
                    {f.included ? (
                      <span className="w-5 h-5 bg-red-50 text-red-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                        ✓
                      </span>
                    ) : (
                      <span className="w-5 h-5 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center text-xs shrink-0">
                        ✕
                      </span>
                    )}
                    <span className={f.included ? "text-gray-700" : "text-gray-400"}>
                      {f.text}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-200 ${
                  plan.popular
                    ? "bg-red-700 hover:bg-red-800 text-white"
                    : "border-2 border-gray-200 hover:border-gray-300 text-gray-700"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}