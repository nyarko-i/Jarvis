"use client";

export default function Hero() {
  return (
    <section className="min-h-screen bg-white flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="flex flex-col gap-6">

            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-700 text-xs font-semibold px-4 py-2 rounded-full w-fit">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
              Now accepting schools for early access
            </div>

            <h1 className="text-5xl font-black text-gray-900 leading-tight">
              Academic Management,
              <br />
              <span className="text-red-700">Completely Automated.</span>
            </h1>

            <p className="text-base text-gray-500 leading-relaxed max-w-md">
              Jarvis replaces messy spreadsheets and manual grading with one intelligent platform built specifically for African private schools, JHS, and SHS academies.
            </p>

            <div className="flex gap-3">
              <a href="#contact" className="bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200">
                Start Free Trial
              </a>
              <a href="#features" className="border-2 border-gray-200 hover:border-gray-300 text-gray-700 text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200">
                See Features
              </a>
            </div>

            <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                Trusted by schools across Ghana
              </p>
              <div className="flex gap-8">
                {[
                  { v: "500+", l: "Students managed" },
                  { v: "15+", l: "Schools onboarded" },
                  { v: "99.9%", l: "Uptime" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="text-2xl font-black text-gray-900">{s.v}</p>
                    <p className="text-xs text-gray-400">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Dashboard mockup */}
          <div className="relative hidden lg:flex justify-center">

            <div className="absolute inset-0 bg-linear-to-br from-red-50 to-orange-50 rounded-3xl" />

            <div className="relative w-full rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-white">

              {/* Browser bar */}
              <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <div className="ml-2 bg-gray-800 rounded px-3 py-0.5 flex-1">
                  <p className="text-xs text-gray-500 font-mono">app.jarvisschool.com</p>
                </div>
              </div>

              {/* App */}
              <div className="flex h-72">

                {/* Sidebar */}
                <div className="w-32 bg-red-700 p-3 shrink-0">
                  <p className="text-white text-xs font-black mb-4 pb-3 border-b border-red-600 tracking-widest">JARVIS</p>
                  {["Dashboard","Students","Results","Attendance","Fees","Teachers"].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-2 py-1.5 rounded text-xs mb-0.5 ${i === 0 ? "bg-white/20 text-white font-semibold" : "text-red-200"}`}>
                      <span className="w-1 h-1 rounded-full bg-current shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 bg-gray-50 p-3">
                  <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-bold text-gray-700">Term 1 Overview</p>
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-semibold">Live</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 mb-3">
                    {[
                      { v: "248", l: "Students", c: "text-red-700" },
                      { v: "94%", l: "Fees Paid", c: "text-green-600" },
                      { v: "18", l: "Teachers", c: "text-gray-800" },
                      { v: "3", l: "Pending", c: "text-yellow-600" },
                    ].map((s) => (
                      <div key={s.l} className="bg-white rounded-lg p-2.5 border border-gray-100">
                        <p className={`text-lg font-black ${s.c}`}>{s.v}</p>
                        <p className="text-xs text-gray-400">{s.l}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-3 px-3 py-1.5 bg-gray-50 border-b border-gray-100">
                      {["Student","Score","Grade"].map((h) => (
                        <p key={h} className="text-xs font-bold text-gray-400 uppercase">{h}</p>
                      ))}
                    </div>
                    {[
                      { name: "Ama Owusu", score: "87", grade: "A", c: "bg-green-100 text-green-700" },
                      { name: "Kofi Mensah", score: "74", grade: "B", c: "bg-blue-100 text-blue-700" },
                      { name: "Abena Asante", score: "61", grade: "C", c: "bg-yellow-100 text-yellow-700" },
                    ].map((r) => (
                      <div key={r.name} className="grid grid-cols-3 px-3 py-2 border-b border-gray-50 last:border-0 items-center">
                        <p className="text-xs text-gray-700 font-medium">{r.name}</p>
                        <p className="text-xs text-gray-600">{r.score}</p>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded w-fit ${r.c}`}>{r.grade}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl border border-gray-100 px-3 py-2.5 flex items-center gap-3">
              <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center text-sm shrink-0">📄</div>
              <div>
                <p className="text-xs font-bold text-gray-900">Report Card Ready</p>
                <p className="text-xs text-gray-400">JHS 2A published</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}