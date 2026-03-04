"use client";

import AppShell from "@/components/AppShell";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
    Settings,
    Moon,
    Sun,
    Shield,
    Palette,
    Terminal,
    Save,
    Wand2,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function SettingsPage() {
    const { settings, updateSettings } = useAppStore();

    const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
    const [passwordAttempt, setPasswordAttempt] = useState("");
    const [error, setError] = useState("");

    const [editApp, setEditApp] = useState({
        appName: settings.appName,
        appVersion: settings.appVersion,
        madeBy: settings.madeBy,
        logoTheme: settings.logoTheme,
    });

    const handleUnlock = () => {
        // In a real app this would be more secure. For demonstration, we use a simple hardcoded master pass
        if (passwordAttempt === "admin" || passwordAttempt === "dev") {
            setIsAdminUnlocked(true);
            setError("");
        } else {
            setError("Incorrect master password");
        }
    };

    const saveAdminSettings = () => {
        updateSettings(editApp);
        alert("Admin settings saved successfully!");
    };

    return (
        <AppShell>
            <div className="space-y-6 animate-fade-in pb-20">
                <div className="flex items-center gap-3">
                    <Link href="/profile" className="p-2 bg-card border border-border rounded-xl text-muted hover:text-foreground hover:bg-surface-hover transition-colors">
                        ←
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <Settings size={24} className="text-primary" />
                            Settings
                        </h1>
                        <p className="text-muted text-sm">App preferences & administration</p>
                    </div>
                </div>

                {/* General Settings */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Palette size={18} className="text-secondary" />
                        Appearance
                    </h2>
                    <div className="flex items-center justify-between py-2">
                        <div>
                            <p className="font-medium">Dark Mode</p>
                            <p className="text-xs text-muted">Switch between light and dark themes</p>
                        </div>
                        <button
                            onClick={() => updateSettings({ isDarkMode: !settings.isDarkMode })}
                            className={cn(
                                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
                                settings.isDarkMode ? "bg-primary" : "bg-border"
                            )}
                        >
                            <span
                                className={cn(
                                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform flex items-center justify-center",
                                    settings.isDarkMode ? "translate-x-6" : "translate-x-1"
                                )}
                            >
                                {settings.isDarkMode ? <Moon size={10} className="text-primary" /> : <Sun size={10} className="text-warning" />}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Developer / Admin Mode */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm overflow-hidden relative">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Terminal size={18} className="text-danger" />
                        Developer Options
                    </h2>

                    {!isAdminUnlocked ? (
                        <div className="space-y-4">
                            <p className="text-sm text-muted">Enter master password to access application branding and core settings.</p>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    value={passwordAttempt}
                                    onChange={(e) => setPasswordAttempt(e.target.value)}
                                    placeholder="Master password (try 'admin')"
                                    className="flex-1 px-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:border-primary text-sm"
                                    onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                                />
                                <button
                                    onClick={handleUnlock}
                                    className="px-4 py-2 bg-primary text-white rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors flex items-center gap-2"
                                >
                                    <Shield size={16} /> Unlock
                                </button>
                            </div>
                            {error && <p className="text-danger text-xs mt-1">{error}</p>}
                        </div>
                    ) : (
                        <div className="space-y-5 animate-fade-in">
                            <div className="p-3 bg-danger/10 text-danger border border-danger/20 rounded-xl text-xs font-semibold flex items-center gap-2">
                                <Shield size={14} />
                                Admin mode active. Changes here affect the global application UI.
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-medium text-muted block mb-1">Application Name</label>
                                    <input
                                        type="text"
                                        value={editApp.appName}
                                        onChange={(e) => setEditApp({ ...editApp, appName: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:border-primary focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-muted block mb-1">Version Number</label>
                                    <input
                                        type="text"
                                        value={editApp.appVersion}
                                        onChange={(e) => setEditApp({ ...editApp, appVersion: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:border-primary focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-muted block mb-1 flex items-center gap-1">Credit / Made By</label>
                                    <input
                                        type="text"
                                        value={editApp.madeBy}
                                        onChange={(e) => setEditApp({ ...editApp, madeBy: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:border-primary focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-muted block mb-1 flex items-center gap-1">
                                        <Wand2 size={12} /> App Logo Icon
                                    </label>
                                    <select
                                        value={editApp.logoTheme}
                                        onChange={(e) => setEditApp({ ...editApp, logoTheme: e.target.value as any })}
                                        className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:border-primary focus:outline-none"
                                    >
                                        <option value="sparkles">✨ Sparkles (Default)</option>
                                        <option value="leaf">🌿 Leaf (Eco/Nature)</option>
                                        <option value="heart">❤️ Heart (Wellness)</option>
                                        <option value="zap">⚡ Zap (Energy)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-2 flex justify-end">
                                <button
                                    onClick={saveAdminSettings}
                                    className="px-6 py-2.5 bg-foreground text-background rounded-xl font-medium text-sm hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
                                >
                                    <Save size={16} /> Save Global Changes
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppShell>
    );
}
