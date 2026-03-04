"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import {
  LogOut,
  Home,
  Calendar,
  Heart,
  Book,
  User,
  Star,
  LayoutDashboard
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/schedule", label: "Schedule", icon: Calendar },
  { href: "/mood", label: "Mood", icon: Heart },
  { href: "/growth", label: "Growth", icon: Book },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/pricing", label: "Premium", icon: Star },
];

export default function Sidebar() {
  const pathname = usePathname();
  const settings = useAppStore((state) => state.settings);

  if (pathname === "/login") return null;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-surface/80 backdrop-blur-xl border-r border-border flex-col z-40">
        {/* Logo */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white shadow-md shadow-primary/30">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg">{settings?.appName || "Smart Planner"}</h1>
              <p className="text-[10px] text-muted">{settings?.appVersion || "v1.0"}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary/10 text-primary shadow-sm"
                    : "text-muted hover:text-foreground hover:bg-surface-hover"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  isActive ? "bg-primary text-white shadow-md shadow-primary/30" : "bg-surface-hover text-muted hover:text-foreground"
                )}>
                  <item.icon size={18} />
                </div>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          <button
            onClick={() => useAppStore.getState().logout()}
            className="w-full px-3 py-2 rounded-xl bg-danger/10 text-danger hover:bg-danger/20 text-center text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <LogOut size={16} />
            Log out
          </button>
          <div className="px-3 py-2 rounded-xl bg-secondary text-center">
            <p className="text-xs text-muted">
              Made by <span className="font-semibold text-primary">{settings?.madeBy || "AI"}</span>
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-5 left-4 right-4 bg-surface/90 backdrop-blur-xl shadow-[0_8px_40px_-10px_rgba(124,58,237,0.25)] rounded-2xl z-50 border border-border/50">
        <div className="flex items-center justify-between px-2 py-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all",
                  isActive
                    ? "bg-primary/10"
                    : "opacity-60 hover:opacity-100"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm",
                  isActive ? "bg-primary text-white shadow-primary/30" : "bg-surface-hover text-muted"
                )}>
                  <item.icon size={16} />
                </div>
                <span className={cn("text-[9px] mt-1 font-medium", isActive ? "text-primary" : "text-muted")}>{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={() => useAppStore.getState().logout()}
            className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl opacity-60 hover:opacity-100 transition-all"
          >
            <LogOut size={20} className="text-danger" />
            <span className="text-[9px] mt-0.5 font-medium text-danger">Exit</span>
          </button>
        </div>
      </nav>
    </>
  );
}
