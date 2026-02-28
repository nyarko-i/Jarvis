/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth();
  const role = session?.user?.role;

  return (
    <div>
      {role === "ADMIN" && <AdminDashboard session={session} />}
      {role === "TEACHER" && <TeacherDashboard session={session} />}
      {role === "PARENT" && <ParentDashboard session={session} />}
      {role === "STUDENT" && <StudentDashboard session={session} />}
    </div>
  );
}

function StatCard({ label, value, icon, color }: {
  label: string;
  value: string;
  icon: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-lg mb-3`}>
        {icon}
      </div>
      <p className="text-2xl font-black text-gray-900">{value}</p>
      <p className="text-xs text-gray-400 mt-0.5">{label}</p>
    </div>
  );
}

function AdminDashboard({ session }: { session: any }) {
  const stats = [
    { label: "Total Students", value: "0", icon: "🎓", color: "bg-blue-50 text-blue-700" },
    { label: "Total Teachers", value: "0", icon: "📚", color: "bg-green-50 text-green-700" },
    { label: "Classes", value: "0", icon: "🏫", color: "bg-purple-50 text-purple-700" },
    { label: "Fees Collected", value: "GH 0", icon: "💰", color: "bg-yellow-50 text-yellow-700" },
  ];

  const actions = [
    { label: "Add Student", icon: "🎓", href: "/dashboard/students/new" },
    { label: "Add Teacher", icon: "📚", href: "/dashboard/teachers/new" },
    { label: "Enter Results", icon: "📝", href: "/dashboard/results" },
    { label: "Announcement", icon: "📢", href: "/dashboard/announcements/new" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-900">Welcome back</h2>
        <p className="text-gray-500 text-sm mt-1">
          Here is what is happening at {session?.user?.schoolName} today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-red-50 rounded-xl transition-colors duration-200 group"
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="text-xs font-semibold text-gray-600 group-hover:text-red-700 text-center">
                {action.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeacherDashboard({ session }: { session: any }) {
  const stats = [
    { label: "My Classes", value: "0", icon: "🏫", color: "bg-blue-50 text-blue-700" },
    { label: "Pending Results", value: "0", icon: "📝", color: "bg-yellow-50 text-yellow-700" },
    { label: "Attendance Today", value: "0%", icon: "📅", color: "bg-green-50 text-green-700" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-900">Welcome back</h2>
        <p className="text-gray-500 text-sm mt-1">
          Here are your classes and tasks for today.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}

function ParentDashboard({ session }: { session: any }) {
  const stats = [
    { label: "My Children", value: "0", icon: "👨‍👩‍👧", color: "bg-blue-50 text-blue-700" },
    { label: "Fee Balance", value: "GH 0", icon: "💰", color: "bg-yellow-50 text-yellow-700" },
    { label: "Attendance", value: "0%", icon: "📅", color: "bg-green-50 text-green-700" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-900">Welcome back</h2>
        <p className="text-gray-500 text-sm mt-1">
          Here is an overview of your child progress.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}

function StudentDashboard({ session }: { session: any }) {
  const stats = [
    { label: "My Results", value: "0", icon: "📝", color: "bg-blue-50 text-blue-700" },
    { label: "Attendance", value: "0%", icon: "📅", color: "bg-green-50 text-green-700" },
    { label: "Announcements", value: "0", icon: "📢", color: "bg-purple-50 text-purple-700" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-900">Welcome back</h2>
        <p className="text-gray-500 text-sm mt-1">
          Here is your academic overview.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}