"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ============================================
// Navbar.tsx
// Fixed top navigation bar for Jarvis landing page.
// Uses Tailwind CSS classes for styling.
// "use client" is required because we use
// useState and useEffect (browser-only APIs).
// ============================================

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  // scrolled = true when user scrolls down — adds a shadow
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* ── LOGO ── */}
        <Link href="/" className="flex items-center gap-2">
            <Image
                src="/logo.png"
                alt="Jarvis Logo"
                width={80}
                height={80}
                className="object-contain"
            />
          <span
            className="font-bold text-4xl text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Jar<span className="text-red-700">vis</span>
          </span>
        </Link>

        {/* ── NAV LINKS (hidden on mobile) ── */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200 no-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── ACTION BUTTONS ── */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-semibold text-gray-900 hover:text-red-700 transition-colors duration-200"
          >
            Log In
          </Link>
          <a
            href="#contact"
            className="bg-red-700 hover:bg-red-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            Get Started
          </a>
        </div>

      </div>
    </nav>
  );
}