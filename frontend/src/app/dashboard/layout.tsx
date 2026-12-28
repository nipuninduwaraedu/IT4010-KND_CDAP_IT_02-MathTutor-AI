"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AppHeader from "@/components/boilerplate/AppHeader";
import { loadSession } from "@/features/auth/session";

// Shared layout for every /dashboard/* page.
// TODO: <owner> - the redirect below is client-side only; replace with a real
// server-side guard once the auth mechanism is agreed.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (!loadSession()) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <>
      <AppHeader />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</div>
    </>
  );
}
