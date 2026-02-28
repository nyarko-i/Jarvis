"use client";

import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

// ============================================
// components/dashboard/TopNav.tsx
// Horizontal top bar showing page title,
// notifications, and user info.
// ============================================

// Maps URL paths to readable page titles
const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/students": "Students",
  "/dashboard/teachers": "Teachers",
  "/dashboard/classes": "Classes",
  "/dashboard/results": "Results",
  "/dashboard/attendance": "Attendance",
  "/dashboard/fees": "Fees",
  "/dashboard/announcements": "Announcements",
  "/dashboard/settings": "Settings",
  "/dashboard/children": "My Children",
};

export default function TopNav() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const pageTitle = pageTitles[pathname] ?? "Dashboard";
  const userEmail = session?.user?.email ?? "";
  const role = session?.user?.role ?? "";

  // Get initials from email for avatar
  const initials = userEmail.slice(0, 2).toUpperCase();

  return (
    <header className="fixed top-0 left-56 right-0 h-16 bg-white border-b border-gray-100 z-30 flex items-center justify-between px-6">

      {/* Page title */}
      <div>
        <h1 className="text-lg font-black text-gray-900">{pageTitle}</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">

        {/* Notification bell */}
        <button className="relative w-9 h-9 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center justify-center transition-colors duration-200">
          <span className="text-base">🔔</span>
          {/* Red dot for unread notifications */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full" />
        </button>

        {/* User info */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-gray-900 leading-none">{userEmail}</p>
            <p className="text-xs text-gray-400 mt-0.5 capitalize">
              {role.charAt(0) + role.slice(1).toLowerCase()}
            </p>
          </div>
          {/* Avatar */}
          <div className="w-9 h-9 bg-red-700 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0">
            {initials}
          </div>
        </div>

      </div>
    </header>
  );
}