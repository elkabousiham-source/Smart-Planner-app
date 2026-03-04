"use client";

import { useHydration } from "@/lib/useHydration";
import { useAppStore } from "@/lib/store";
import { useEffect } from "react";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const hydrated = useHydration();
    const settings = useAppStore((state) => state.settings);

    useEffect(() => {
        if (hydrated) {
            if (settings?.isDarkMode) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
        }
    }, [hydrated, settings?.isDarkMode]);

    return <>{children}</>;
}
