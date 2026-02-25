// ============================================
// Features.tsx
// 6 core features shown as cards.
// ============================================

const features = [
  {
    icon: "📊",
    title: "Automated Results",
    desc: "Teachers enter scores. Jarvis calculates totals, assigns grades, ranks students, and generates report cards instantly.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Parent Portal",
    desc: "Parents log in to see results, attendance, fee balance, and announcements in real time. No more waiting for printouts.",
  },
  {
    icon: "💰",
    title: "Fees Tracking",
    desc: "Record payments, track outstanding balances, and give parents a clear view of their payment history.",
  },
  {
    icon: "📅",
    title: "Attendance Module",
    desc: "Teachers mark attendance daily in seconds. Monthly percentages are calculated and surfaced automatically.",
  },
  {
    icon: "📄",
    title: "One-Click Report Cards",
    desc: "Professional PDF report cards with your school logo, grades, class position, and teacher remarks — generated instantly.",
  },
  {
    icon: "🔒",
    title: "Role-Based Security",
    desc: "Admins, teachers, parents, and students each see only what they need. Data is encrypted and isolated per school.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-red-50 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 border border-red-100">
            What Jarvis Does
          </span>
          <h2 className="text-4xl font-black text-gray-900 mb-4">
            Everything a school needs.
            <br />
            Nothing it does not.
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
            Jarvis combines results management, parent communication, fees
            tracking, and attendance into one clean platform.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:bg-red-100 transition-colors duration-200">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}