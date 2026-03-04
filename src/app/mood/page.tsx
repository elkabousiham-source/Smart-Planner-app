"use client";

import AppShell from "@/components/AppShell";
import { useAppStore, getAIRecommendation } from "@/lib/store";
import type { MoodLevel, EnergyLevel } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Heart,
  TrendingUp,
  TrendingDown,
  Minus,
  Brain,
  Zap,
  CloudRain,
  Sun,
  Coffee,
  Moon,
} from "lucide-react";
import { useState } from "react";

const moodOptions: { value: MoodLevel; label: string; emoji: string; color: string; description: string }[] = [
  { value: "energized", label: "Energized", emoji: "⚡", color: "bg-success/10 border-success/30 text-success", description: "Full of energy and motivation" },
  { value: "focused", label: "Focused", emoji: "🎯", color: "bg-primary/10 border-primary/30 text-primary", description: "Clear mind, ready for deep work" },
  { value: "neutral", label: "Neutral", emoji: "😐", color: "bg-muted/10 border-muted/30 text-muted", description: "Feeling okay, not great not bad" },
  { value: "tired", label: "Tired", emoji: "😴", color: "bg-warning/10 border-warning/30 text-warning", description: "Low energy, need rest" },
  { value: "stressed", label: "Stressed", emoji: "😰", color: "bg-danger/10 border-danger/30 text-danger", description: "Feeling overwhelmed or anxious" },
  { value: "low", label: "Low", emoji: "😔", color: "bg-secondary/10 border-secondary/30 text-secondary", description: "Low motivation, feeling down" },
];

const moodIcons: Record<MoodLevel, React.ReactNode> = {
  energized: <Zap size={16} />,
  focused: <Brain size={16} />,
  neutral: <Coffee size={16} />,
  tired: <Moon size={16} />,
  stressed: <CloudRain size={16} />,
  low: <CloudRain size={16} />,
};

const moodTrendColors: Record<MoodLevel, string> = {
  energized: "text-success",
  focused: "text-primary",
  neutral: "text-muted",
  tired: "text-warning",
  stressed: "text-danger",
  low: "text-secondary",
};

const moodDotColors: Record<MoodLevel, string> = {
  energized: "bg-success",
  focused: "bg-primary",
  neutral: "bg-muted",
  tired: "bg-warning",
  stressed: "bg-danger",
  low: "bg-secondary",
};

export default function MoodPage() {
  const { currentMood, currentEnergy, addMoodEntry, moodHistory, autoReschedule } = useAppStore();
  const [selectedMood, setSelectedMood] = useState<MoodLevel>(currentMood);
  const [selectedEnergy, setSelectedEnergy] = useState<EnergyLevel>(currentEnergy);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    addMoodEntry({ mood: selectedMood, energy: selectedEnergy, note: note || undefined });
    autoReschedule();
    setSubmitted(true);
    setNote("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  const recommendation = getAIRecommendation(selectedMood, selectedEnergy);

  const recentHistory = [...moodHistory].reverse().slice(0, 10);

  const moodTrend = () => {
    if (moodHistory.length < 2) return "stable";
    const recent = moodHistory.slice(-3);
    const moodScores: Record<MoodLevel, number> = {
      energized: 5, focused: 4, neutral: 3, tired: 2, stressed: 1, low: 0,
    };
    const avg = recent.reduce((sum, m) => sum + moodScores[m.mood], 0) / recent.length;
    const prev = moodHistory.slice(-6, -3);
    if (prev.length === 0) return "stable";
    const prevAvg = prev.reduce((sum, m) => sum + moodScores[m.mood], 0) / prev.length;
    if (avg > prevAvg + 0.5) return "improving";
    if (avg < prevAvg - 0.5) return "declining";
    return "stable";
  };

  const trend = moodTrend();

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Mood & Energy Check-in</h1>
          <p className="text-muted text-sm">How are you feeling right now? Your schedule adapts to you.</p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-sm font-medium animate-fade-in">
            Check-in recorded! Your schedule has been optimized based on your current state.
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Check-in Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mood Selection */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Heart size={18} className="text-secondary" />
                How are you feeling?
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {moodOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedMood(option.value)}
                    className={cn(
                      "p-4 rounded-xl border-2 transition-all text-left",
                      selectedMood === option.value
                        ? cn(option.color, "shadow-md scale-[1.02]")
                        : "border-border hover:border-primary/20 bg-white"
                    )}
                  >
                    <div className="text-2xl mb-2">{option.emoji}</div>
                    <div className="text-sm font-semibold">{option.label}</div>
                    <div className="text-[11px] text-muted mt-0.5">{option.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Energy Level */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Zap size={18} className="text-warning" />
                Energy Level
              </h2>
              <div className="flex gap-3">
                {([1, 2, 3, 4, 5] as EnergyLevel[]).map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedEnergy(level)}
                    className={cn(
                      "flex-1 py-6 rounded-xl border-2 transition-all flex flex-col items-center gap-2",
                      selectedEnergy >= level
                        ? level <= 2
                          ? "bg-danger/10 border-danger/30 text-danger"
                          : level <= 3
                            ? "bg-warning/10 border-warning/30 text-warning"
                            : "bg-success/10 border-success/30 text-success"
                        : "border-border bg-white text-muted"
                    )}
                  >
                    <div className={cn(
                      "w-3 rounded-full transition-all",
                      selectedEnergy >= level ? "h-8" : "h-4",
                      selectedEnergy >= level
                        ? level <= 2 ? "bg-danger" : level <= 3 ? "bg-warning" : "bg-success"
                        : "bg-border"
                    )} />
                    <span className="text-xs font-medium">{level}</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-2 px-2">
                <span className="text-[11px] text-muted">Very Low</span>
                <span className="text-[11px] text-muted">Very High</span>
              </div>
            </div>

            {/* Note */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="font-semibold mb-3">Quick Note (optional)</h2>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary resize-none h-24"
                placeholder="What's on your mind? Any context about how you're feeling..."
              />
            </div>

            {/* AI Preview */}
            <div className="gradient-cool rounded-2xl p-5 text-white">
              <div className="flex items-start gap-3">
                <Sparkles size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-xs uppercase tracking-wider mb-1 opacity-80">AI Response Preview</p>
                  <p className="text-sm leading-relaxed">{recommendation}</p>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
            >
              Save Check-in & Optimize Schedule
            </button>
          </div>

          {/* Sidebar - History & Trends */}
          <div className="space-y-4">
            {/* Current State */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold mb-3">Current State</h3>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-background">
                <span className="text-2xl">
                  {moodOptions.find((m) => m.value === currentMood)?.emoji}
                </span>
                <div>
                  <div className="text-sm font-semibold capitalize">{currentMood}</div>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          "w-2 h-4 rounded-full",
                          i < currentEnergy ? "bg-primary" : "bg-border"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mood Trend */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold mb-3">Mood Trend</h3>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-background">
                {trend === "improving" ? (
                  <TrendingUp size={20} className="text-success" />
                ) : trend === "declining" ? (
                  <TrendingDown size={20} className="text-danger" />
                ) : (
                  <Minus size={20} className="text-muted" />
                )}
                <div>
                  <div className="text-sm font-semibold capitalize">{trend}</div>
                  <div className="text-xs text-muted">Based on recent check-ins</div>
                </div>
              </div>
            </div>

            {/* Recent History */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold mb-3">Recent Check-ins</h3>
              <div className="space-y-3">
                {recentHistory.map((entry) => {
                  const date = new Date(entry.timestamp);
                  return (
                    <div key={entry.id} className="flex items-start gap-3">
                      <div className={cn("w-2 h-2 rounded-full mt-1.5 shrink-0", moodDotColors[entry.mood])} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium capitalize">{entry.mood}</span>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className={cn(
                                  "w-1 h-2 rounded-full",
                                  i < entry.energy ? "bg-primary" : "bg-border"
                                )}
                              />
                            ))}
                          </div>
                        </div>
                        {entry.note && (
                          <p className="text-xs text-muted mt-0.5 truncate">{entry.note}</p>
                        )}
                        <p className="text-[10px] text-muted mt-0.5">
                          {date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-card rounded-2xl border border-border p-5">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Sun size={16} className="text-warning" />
                Wellness Tips
              </h3>
              <div className="space-y-2 text-sm text-muted">
                <p>- Regular check-ins help your AI learn your patterns</p>
                <p>- Honest entries lead to better schedule optimization</p>
                <p>- Recovery days are just as important as productive ones</p>
                <p>- Your mood data is private and only used locally</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
