// ============================================
// Footer.tsx
// Dark footer with links and copyright.
// ============================================

import Image from "next/image";

const links = {
  Product: ["Features", "Pricing", "How It Works", "Changelog"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Security", "Data Processing"],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="Jarvis Logo"
                width={32}
                height={32}
                className="object-contain"
              />
              <span className="text-white font-black text-lg">
                Jar<span className="text-red-500">vis</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Smart Academic Management for Modern Schools. Built for African institutions.
            </p>
            <p className="text-xs text-gray-600 mt-4">Made in Ghana 🇬🇭</p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <p className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-4">
                {title}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © {currentYear} Jarvis. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "WhatsApp"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-gray-600 hover:text-white transition-colors duration-200"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}