// ============================================
// CTA.tsx
// Final call-to-action before the footer.
// Red background for strong visual contrast.
// ============================================

export default function CTA() {
  return (
    <section className="py-24 bg-red-700 relative overflow-hidden">

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl font-black text-white mb-4">
          Ready to modernize your school?
        </h2>
        <p className="text-red-200 text-base mb-10 leading-relaxed">
          Join schools across Ghana who have already made the switch to Jarvis.
          Start your free 30-day trial today — no credit card required.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="#contact"
            className="bg-white text-red-700 hover:bg-red-50 font-semibold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Start Free Trial
          </a>
          <a
            href="#contact"
            className="border-2 border-white/40 hover:border-white text-white font-semibold px-8 py-3.5 rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5"
          >
            Talk to Us First
          </a>
        </div>
      </div>
    </section>
  );
}