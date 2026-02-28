export type NavItem = {
  label: string;
  href: string;
  icon: string;
};

export const navItems: Record<string, NavItem[]> = {
  ADMIN: [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "Students", href: "/dashboard/students", icon: "👨‍🎓" },
    { label: "Teachers", href: "/dashboard/teachers", icon: "👨‍🏫" },
    { label: "Classes", href: "/dashboard/classes", icon: "🏫" },
    { label: "Results", href: "/dashboard/results", icon: "📝" },
    { label: "Attendance", href: "/dashboard/attendance", icon: "📅" },
    { label: "Fees", href: "/dashboard/fees", icon: "💰" },
    { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
    { label: "Settings", href: "/dashboard/settings", icon: "⚙️" },
  ],
  TEACHER: [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "My Classes", href: "/dashboard/classes", icon: "🏫" },
    { label: "Enter Scores", href: "/dashboard/results", icon: "📝" },
    { label: "Attendance", href: "/dashboard/attendance", icon: "📅" },
    { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
  ],
  PARENT: [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "My Children", href: "/dashboard/children", icon: "👨‍👩‍👧" },
    { label: "Results", href: "/dashboard/results", icon: "📝" },
    { label: "Attendance", href: "/dashboard/attendance", icon: "📅" },
    { label: "Fees", href: "/dashboard/fees", icon: "💰" },
    { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
  ],
  STUDENT: [
    { label: "Dashboard", href: "/dashboard", icon: "📊" },
    { label: "My Results", href: "/dashboard/results", icon: "📝" },
    { label: "Attendance", href: "/dashboard/attendance", icon: "📅" },
    { label: "Announcements", href: "/dashboard/announcements", icon: "📢" },
  ],
};