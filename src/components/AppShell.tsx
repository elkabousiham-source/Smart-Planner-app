"use client";

import Sidebar from "./Sidebar";
import { useHydration } from "@/lib/useHydration";
import { useAppStore } from "@/lib/store";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const hydrated = useHydration();
  const { isLoggedIn } = useAppStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (hydrated && !isLoggedIn && pathname !== "/login") {
      router.push("/login");
    }
  }, [hydrated, isLoggedIn, pathname, router]);

  if (!hydrated || (!isLoggedIn && pathname !== "/login")) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse-soft flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary" />
          <span className="text-sm text-muted">Loading Smart Planner...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="md:ml-64 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pt-16 pb-28 md:pt-6 md:pb-6">
          {children}
        </div>
      </main>
    </div>
  );
}
