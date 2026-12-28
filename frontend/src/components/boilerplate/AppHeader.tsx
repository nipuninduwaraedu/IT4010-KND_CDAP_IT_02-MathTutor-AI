"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearSession } from "@/features/auth/session";

const NAV_ITEMS = [
  { href: "/dashboard/student", label: "Student" },
  { href: "/dashboard/teacher", label: "Teacher" },
  { href: "/dashboard/knowledge", label: "Knowledge" },
  { href: "/dashboard/misconceptions", label: "Misconceptions" },
  { href: "/dashboard/feedback", label: "Feedback" },
  { href: "/dashboard/recommendations", label: "Recommendations" },
];

// Shared header for all dashboards: project name and logout.
// TODO: <owner> - add module navigation or user menu if needed.
export default function AppHeader() {
  const router = useRouter();

  function handleLogout() {
    clearSession();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/welcome" className="text-base font-extrabold tracking-tight text-slate-900">
          Misconception Detection System
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-indigo-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
