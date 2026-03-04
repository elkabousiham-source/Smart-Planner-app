"use client";

import { useState, useEffect } from "react";
import { Eye, EyeOff, Laptop, Calendar, CheckCircle2, Star, Sparkles, ArrowRight, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const [step, setStep] = useState<0 | 1>(0);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mounted, setMounted] = useState(false);
    const router = useRouter();
    const login = useAppStore((state) => state.login);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login();
        router.push("/");
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-surface to-surface-hover dark:from-background dark:to-surface flex items-center justify-center p-0 md:p-6 overflow-hidden relative">
            {/* Ambient background glowing orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full pointer-events-none animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="w-full h-[100dvh] md:h-auto max-w-[1000px] md:min-h-[700px] bg-surface/60 backdrop-blur-2xl md:rounded-[2.5rem] md:shadow-2xl md:shadow-primary/10 overflow-hidden md:border border-border/50 flex relative">

                {/* ─── LEFT PANEL (Branding/Onboarding) ─── */}
                <div className={cn(
                    "absolute md:relative inset-0 md:inset-auto w-full md:w-[45%] lg:w-1/2 bg-gradient-to-br from-primary/5 to-transparent flex flex-col p-8 pb-24 md:p-12 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] z-10 overflow-y-auto scrollbar-hide",
                    step === 1 ? "-translate-x-full md:translate-x-0" : "translate-x-0"
                )}>
                    {/* Abstract Grid Background */}
                    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.05]" />

                    <div className="relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white mb-8 shadow-lg shadow-primary/25">
                            <Zap size={24} className="fill-white/20" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black leading-[1.05] tracking-tight text-foreground">
                            Plan.<br />
                            <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent drop-shadow-sm">Focus.</span><br />
                            Achieve.
                        </h1>
                        <p className="text-muted mt-5 text-sm md:text-base font-medium leading-relaxed max-w-sm">
                            Experience the next generation of task management. AI-driven insights, beautiful interfaces, and seamless productivity.
                        </p>
                    </div>

                    <div className="mt-auto relative z-10 pt-8 pb-12 md:pb-0">
                        {/* Floating Dashboard Abstract */}
                        <div className="relative w-full aspect-square max-h-[320px] mx-auto flex items-center justify-center perspective-[1000px] mb-8 md:mb-0">
                            {/* Glowing backdrop */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] animate-pulse" />

                            {/* Main Floating Card */}
                            <div className="relative w-64 h-72 bg-surface/90 rounded-3xl border border-white/20 dark:border-white/10 flex flex-col p-5 shadow-2xl shadow-primary/20 rotate-[-4deg] hover:rotate-0 hover:scale-105 transition-all duration-500 backdrop-blur-xl">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-danger/80" />
                                        <div className="w-3 h-3 rounded-full bg-warning/80" />
                                        <div className="w-3 h-3 rounded-full bg-success/80" />
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Laptop size={14} className="text-primary" />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="w-full h-14 rounded-2xl bg-surface-hover/80 border border-border/50 flex items-center px-4 gap-3">
                                        <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                                            <div className="w-3 h-3 bg-primary rounded-full" />
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <div className="w-full h-2.5 rounded-full bg-foreground/20" />
                                            <div className="w-1/2 h-2 rounded-full bg-muted/40" />
                                        </div>
                                    </div>
                                    <div className="w-full h-14 rounded-2xl bg-surface-hover/80 border border-border/50 flex items-center px-4 gap-3 opacity-70">
                                        <div className="w-6 h-6 rounded-full border-2 border-muted" />
                                        <div className="flex-1 space-y-2">
                                            <div className="w-3/4 h-2.5 rounded-full bg-foreground/10" />
                                            <div className="w-1/3 h-2 rounded-full bg-muted/30" />
                                        </div>
                                    </div>
                                    <div className="w-full h-14 rounded-2xl bg-primary/5 border border-primary/20 flex items-center px-4 gap-3">
                                        <Sparkles size={18} className="text-primary" />
                                        <div className="flex-1">
                                            <div className="w-4/5 h-2.5 rounded-full bg-primary/40" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Floating Elements */}
                            <div className="absolute top-4 right-2 w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-500 rounded-xl flex items-center justify-center rotate-[15deg] translate-y-2 animate-bounce shadow-xl backdrop-blur-md">
                                <CheckCircle2 size={24} />
                            </div>
                            <div className="absolute bottom-10 -left-4 w-14 h-14 bg-violet-50 text-violet-600 border border-violet-100 dark:bg-violet-500/10 dark:border-violet-500/20 dark:text-violet-500 rounded-2xl flex items-center justify-center rotate-[-12deg] shadow-xl backdrop-blur-md">
                                <Calendar size={28} />
                            </div>
                            <div className="absolute top-1/2 -right-6 w-10 h-10 bg-orange-50 text-orange-500 border border-orange-100 dark:bg-orange-500/10 dark:border-orange-500/20 dark:text-orange-500 rounded-xl flex items-center justify-center rotate-[25deg] shadow-lg backdrop-blur-md">
                                <Star size={20} />
                            </div>
                        </div>

                        {/* Mobile Only: Proceed Button */}
                        <div className="md:hidden w-full pb-8 mb-8">
                            <button
                                onClick={() => setStep(1)}
                                className="w-full h-14 bg-primary text-white rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-transform active:scale-[0.98]"
                            >
                                Get Started <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* ─── RIGHT PANEL (Login Form) ─── */}
                <div className={cn(
                    "absolute md:relative inset-0 md:inset-auto w-full md:w-[55%] lg:w-1/2 bg-surface/95 dark:bg-surface/80 flex flex-col p-8 pb-12 md:p-12 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] z-20 md:translate-x-0 border-l border-white/10 overflow-y-auto scrollbar-hide",
                    step === 0 ? "translate-x-full md:translate-x-0" : "translate-x-0"
                )}>
                    {/* Mobile Only: Back Button */}
                    <button
                        onClick={() => setStep(0)}
                        className="md:hidden w-10 h-10 rounded-2xl bg-surface-hover border border-border flex items-center justify-center text-foreground mb-8 hover:bg-border transition-colors"
                    >
                        ←
                    </button>

                    <div className="flex-1 flex flex-col justify-center max-w-sm w-full mx-auto min-h-full py-4 md:py-0">
                        <div className="mb-8">
                            <h2 className="text-3xl font-black mb-2 text-foreground">
                                Welcome back
                            </h2>
                            <p className="text-muted text-sm font-medium">Continue your productive journey.</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-1.5 focus-within:text-primary transition-colors">
                                <label className="text-[13px] font-bold text-foreground">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="hello@example.com"
                                    className="w-full px-4 py-3.5 bg-background dark:bg-surface-hover/60 rounded-xl border border-border text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                    required
                                />
                            </div>

                            <div className="space-y-1.5 focus-within:text-primary transition-colors">
                                <div className="flex justify-between items-center">
                                    <label className="text-[13px] font-bold text-foreground">Password</label>
                                    <a href="#" className="text-xs text-primary font-semibold hover:underline">Forgot?</a>
                                </div>
                                <div className="relative group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        className="w-full px-4 py-3.5 bg-background dark:bg-surface-hover/60 rounded-xl border border-border text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary pr-12 transition-all shadow-sm"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-surface-hover transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 rounded-xl font-bold text-base transition-all hover:shadow-lg active:scale-[0.98] mt-2 flex items-center justify-center gap-2 group">
                                Sign In
                                <ArrowRight size={18} className="opacity-70 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <div className="relative my-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border"></div>
                                </div>
                                <div className="relative flex justify-center text-xs">
                                    <span className="bg-surface dark:bg-[#120f26] px-4 text-muted font-medium">Or continue with</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" className="w-full h-12 rounded-xl border border-border bg-background hover:bg-surface-hover flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-sm active:scale-[0.98]">
                                    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true"><path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" /><path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" /><path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" /><path d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z" fill="#34A853" /></svg>
                                    Google
                                </button>
                                <button type="button" className="w-full h-12 rounded-xl border border-border bg-background hover:bg-surface-hover flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-sm active:scale-[0.98]">
                                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-foreground" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12.026 2C6.476 2 2 6.471 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.529-4.474-10-10.026-10z" /></svg>
                                    GitHub
                                </button>
                            </div>

                            <p className="text-center text-sm text-muted mt-8 mb-6 md:mb-0">
                                Don&apos;t have an account? <span className="text-primary font-bold cursor-pointer hover:underline">Sign up</span>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
