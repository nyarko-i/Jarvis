"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { navItems, NavItem } from "@/lib/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const role = session?.user?.role ?? "STUDENT";
  const schoolName = session?.user?.schoolName ?? "Jarvis";
  const links = navItems[role] ?? [];

  return (
    <aside className="fixed top-0 left-0 h-screen w-56 bg-red-700 flex flex-col z-40">

      {/* Logo */}
      <div className="px-5 py-5 border-b border-red-600">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-red-700 font-black text-sm shrink-0">
            J
          </div>
          <div>
            <p className="text-white font-black text-sm leading-none">Jarvis</p>
            <p className="text-red-200 text-xs mt-0.5 truncate max-w-32">{schoolName}</p>
          </div>
        </div>
      </div>

      {/* Role badge */}
      <div className="px-5 py-3 border-b border-red-600">
        <span className="text-xs font-bold text-red-200 uppercase tracking-widest">
          {role.charAt(0) + role.slice(1).toLowerCase()}
        </span>
      </div>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {links.map((item: NavItem) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white text-red-700 shadow-sm"
                  : "text-red-100 hover:bg-white/15 hover:text-white"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sign out */}
      <div className="px-3 py-4 border-t border-red-600">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-200 hover:bg-white/15 hover:text-white transition-all duration-200"
        >
          <span className="text-base">🚪</span>
          Sign Out
        </button>
      </div>

    </aside>
  );
}