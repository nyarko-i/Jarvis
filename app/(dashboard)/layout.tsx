import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import Sidebar from "@/components/dashboard/sidebar";
import TopNav from "@/components/dashboard/TopNav";

// ============================================
// app/(dashboard)/layout.tsx
// Wraps all dashboard pages with the sidebar
// and top navbar. Also protects all dashboard
// routes — if not logged in, redirect to login.
// ============================================

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check session on the server
  const session = await auth();

  // If not logged in, redirect to login
  if (!session) {
    redirect("/login");
  }

  return (
    <SessionProvider session={session}>
      <div className="min-h-screen bg-gray-50">

        {/* Sidebar — fixed left */}
        <Sidebar />

        {/* Top navbar — fixed top */}
        <TopNav />

        {/* Main content — offset by sidebar and topnav */}
        <main className="ml-56 pt-16 p-6 min-h-screen">
          {children}
        </main>

      </div>
    </SessionProvider>
  );
}