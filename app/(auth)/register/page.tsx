"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerSchool } from "@/app/actions/register";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    schoolName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await registerSchool(formData);

      if (!result.success) {
        setError(result.error ?? "Something went wrong.");
      } else {
        router.push("/login?registered=true");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-red-700 rounded-xl flex items-center justify-center text-white font-black text-xl">
              J
            </div>
            <span className="font-black text-2xl text-gray-900">
              Jar<span className="text-red-700">vis</span>
            </span>
          </Link>
          <h1 className="text-2xl font-black text-gray-900 mb-1">Register your school</h1>
          <p className="text-sm text-gray-500">Start your free 30-day trial today</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                School Name
              </label>
              <input
                type="text"
                name="schoolName"
                required
                value={formData.schoolName}
                onChange={handleChange}
                placeholder="Greenfield Academy"
                className="px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@yourschool.edu.gh"
                className="px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+233 XX XXX XXXX"
                className="px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                className="px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                className="px-4 py-3 border-2 border-gray-100 rounded-xl text-sm focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              By registering, you agree to our Terms of Service and Privacy Policy.
              Your 30-day free trial starts immediately. No credit card required.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-700 hover:bg-red-800 disabled:bg-red-400 text-white font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg mt-2"
            >
              {loading ? "Creating your account..." : "Create School Account"}
            </button>

          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-red-700 font-semibold hover:text-red-800">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}