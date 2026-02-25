/* eslint-disable react/no-unescaped-entities */
// ============================================
// Testimonials.tsx
// Social proof section. Dark background.
// Replace with real testimonials later.
// ============================================

const testimonials = [
  {
    quote: "Before Jarvis, computing end-of-term results took our teachers three full days. Now it takes less than an hour. Parents were amazed to get digital report cards the same day exams ended.",
    name: "Agnes Owusu",
    role: "Headmistress, Greenfield Academy — Accra",
    initials: "AO",
    color: "bg-red-700",
  },
  {
    quote: "The parent portal has completely changed how we communicate with families. Parents no longer call to ask about fees or results — they just log in. My front desk team now has time for real work.",
    name: "Kwabena Asante",
    role: "Director, Royal Stars School — Kumasi",
    initials: "KA",
    color: "bg-blue-700",
  },
  {
    quote: "As a teacher, entering scores used to mean hours after school. Jarvis is so intuitive I finish my entire class in 20 minutes on my phone. It genuinely respects my time.",
    name: "Beatrice Mensah",
    role: "Mathematics Teacher, Cornerstone JHS — Tema",
    initials: "BM",
    color: "bg-green-700",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-900/50 text-red-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-red-800">
            What Schools Say
          </span>
          <h2 className="text-4xl font-black text-white mb-4">
            Schools love Jarvis.
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-base leading-relaxed">
            From private academies to JHS schools — see why administrators are switching to Jarvis.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-7 hover:border-red-800 transition-all duration-200 hover:-translate-y-1"
            >
              {/* Big quote mark */}
              <p className="text-5xl text-red-700 font-black leading-none mb-4 opacity-60">
                "
              </p>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}