"use client";

import AppShell from "@/components/AppShell";
import { Check, Zap, Crown, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const plans = [
    {
        name: "Free",
        icon: <Check className="text-secondary" size={24} />,
        color: "bg-secondary/10",
        description: "Perfect for getting started",
        price: "$0",
        features: [
            "Basic daily planning",
            "1 plan per day",
            "Community support",
            "Basic mood tracking",
            "Task completion tracking"
        ],
        buttonText: "Get Started",
        popular: false,
    },
    {
        name: "Pro",
        icon: <Zap className="text-primary" size={24} />,
        color: "bg-primary/10",
        description: "For serious planners",
        price: "$12",
        period: "/4months",
        features: [
            "Advanced AI planning",
            "5 plans per day",
            "Email support",
            "Mood analytics dashboard",
            "Priority recommendations",
            "Custom task categories",
            "Export plans to PDF"
        ],
        buttonText: "Subscribe to Pro",
        popular: true,
    },
    {
        name: "Premium",
        icon: <Crown className="text-accent" size={24} />,
        color: "bg-accent/10",
        description: "Maximum productivity",
        price: "$25",
        period: "/4months",
        features: [
            "Unlimited plans",
            "Priority support",
            "Advanced analytics",
            "Custom preferences",
            "Team collaboration",
            "API access",
            "White-label options"
        ],
        buttonText: "Get Premium",
        popular: false,
    }
];

export default function PricingPage() {
    const [loading, setLoading] = useState(false);

    return (
        <AppShell>
            <div className="space-y-6 animate-fade-in pb-20">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <h1 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h1>
                    <p className="text-muted">Choose the perfect plan for your productivity journey. Upgrade, downgrade, or cancel anytime.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={cn(
                                "relative bg-card rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300",
                                plan.popular ? "border-2 border-primary shadow-xl shadow-primary/10 scale-105 z-10" : "border border-border hover:border-primary/30"
                            )}
                        >
                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className={cn("w-14 h-14 rounded-full flex items-center justify-center mb-4", plan.color)}>
                                {plan.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                            <p className="text-sm text-muted mb-6">{plan.description}</p>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                {plan.period && <span className="text-sm text-muted font-medium">{plan.period}</span>}
                            </div>

                            <div className="w-full space-y-4 mb-8 text-left flex-1">
                                {plan.features.map(feature => (
                                    <div key={feature} className="flex items-start gap-3 text-sm">
                                        <CheckCircle2 size={16} className="text-success shrink-0 mt-0.5" />
                                        <span className="text-muted-foreground">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                className={cn(
                                    "w-full py-3 rounded-xl font-semibold text-sm transition-all",
                                    plan.popular
                                        ? "bg-primary text-white hover:bg-primary-dark shadow-md"
                                        : "bg-surface border border-border hover:bg-background"
                                )}
                                onClick={() => {
                                    setLoading(true);
                                    setTimeout(() => setLoading(false), 1000);
                                }}
                            >
                                {loading ? "Processing..." : plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </AppShell>
    );
}
