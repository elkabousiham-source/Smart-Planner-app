"use client";

import AppShell from "@/components/AppShell";
import ProjectFormModal, { emptyProjectForm } from "@/components/ProjectFormModal";
import { useAppStore, suggestLearningActivity } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Target,
  Sparkles,
  TrendingUp,
  Clock,
  ChevronRight,
  Plus,
  Award,
  Lightbulb,
  Rocket,
} from "lucide-react";
import { useState } from "react";

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  "Technical Skills": { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" },
  "Knowledge": { bg: "bg-accent/10", text: "text-accent", border: "border-accent/20" },
  "Health": { bg: "bg-success/10", text: "text-success", border: "border-success/20" },
  "Creative Skills": { bg: "bg-secondary/10", text: "text-secondary", border: "border-secondary/20" },
  "Languages": { bg: "bg-warning/10", text: "text-warning", border: "border-warning/20" },
};

const defaultColors = { bg: "bg-muted/10", text: "text-muted", border: "border-muted/20" };

export default function GrowthPage() {
  const { growthGoals, updateGrowthGoal, addGrowthGoal, currentEnergy, profile } = useAppStore();
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [logHours, setLogHours] = useState(0.5);

  const suggestion = suggestLearningActivity(profile.interests, currentEnergy);

  const totalProgress = growthGoals.length > 0
    ? Math.round(growthGoals.reduce((sum, g) => sum + g.progress, 0) / growthGoals.length)
    : 0;

  const totalHoursLogged = growthGoals.reduce((sum, g) => sum + g.completedHours, 0);

  const handleLogTime = (goalId: string) => {
    updateGrowthGoal(goalId, logHours);
    setSelectedGoal(null);
    setLogHours(0.5);
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Rocket size={24} className="text-primary" />
            Personal Growth
          </h1>
          <p className="text-muted text-sm">Always in development — track your skills, habits, and knowledge</p>
        </div>

        {/* AI Suggestion */}
        <div className="gradient-warm rounded-2xl p-5 text-white relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 translate-x-1/2" />
          <div className="relative flex items-start gap-3">
            <Lightbulb size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">AI Suggestion for Now</p>
              <p className="text-sm font-medium">{suggestion}</p>
              <p className="text-xs mt-2 opacity-70">
                Based on your energy level ({currentEnergy}/5) and interests
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <Target size={16} className="text-primary" />
              <span className="text-xs text-muted font-medium">Active Goals</span>
            </div>
            <div className="text-2xl font-bold">{growthGoals.length}</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-success" />
              <span className="text-xs text-muted font-medium">Avg Progress</span>
            </div>
            <div className="text-2xl font-bold">{totalProgress}%</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-accent" />
              <span className="text-xs text-muted font-medium">Hours Logged</span>
            </div>
            <div className="text-2xl font-bold">{totalHoursLogged}</div>
          </div>
        </div>

        {/* Growth Goals */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Your Growth Goals</h2>
            <button
              onClick={() => setShowProjectModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors shadow-md shadow-primary/20"
            >
              <Plus size={16} /> Add Goal
            </button>
          </div>
          {growthGoals.map((goal) => {
            const colors = categoryColors[goal.category] || defaultColors;
            const isSelected = selectedGoal === goal.id;

            return (
              <div
                key={goal.id}
                className={cn(
                  "bg-card rounded-2xl border border-border overflow-hidden transition-all card-hover",
                  isSelected && "ring-2 ring-primary/30"
                )}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium border", colors.bg, colors.text, colors.border)}>
                          {goal.category}
                        </span>
                        {goal.progress >= 100 && (
                          <Award size={14} className="text-warning" />
                        )}
                      </div>
                      <h3 className="font-semibold text-lg">{goal.title}</h3>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                        <span>{goal.completedHours}h / {goal.targetHours}h</span>
                        <span>{goal.progress}% complete</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="w-16 h-16 relative">
                        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                          <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                          <circle
                            cx="18"
                            cy="18"
                            r="15.5"
                            fill="none"
                            stroke="#6366f1"
                            strokeWidth="3"
                            strokeDasharray={`${goal.progress * 0.975} 97.5`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                          {goal.progress}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4 h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500 gradient-primary"
                      style={{ width: `${Math.min(100, goal.progress)}%` }}
                    />
                  </div>

                  {/* Activities */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {goal.activities.map((activity) => (
                      <span
                        key={activity}
                        className="text-[10px] px-2 py-1 rounded-lg bg-background text-muted font-medium"
                      >
                        {activity}
                      </span>
                    ))}
                  </div>

                  {/* Log Time Button */}
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedGoal(isSelected ? null : goal.id)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all",
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      )}
                    >
                      <Plus size={12} />
                      Log Time
                    </button>
                  </div>

                  {/* Log Time Form */}
                  {isSelected && (
                    <div className="mt-4 p-4 rounded-xl bg-background border border-border animate-fade-in">
                      <label className="text-xs font-medium text-muted mb-2 block">Hours to log</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={0.25}
                          max={4}
                          step={0.25}
                          value={logHours}
                          onChange={(e) => setLogHours(parseFloat(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-bold w-12 text-right">{logHours}h</span>
                        <button
                          onClick={() => handleLogTime(goal.id)}
                          className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-medium hover:bg-primary-dark transition-colors"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recommended Learning */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-primary" />
            Recommended for You
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { title: "TypeScript Advanced Patterns", type: "Course", duration: "2h", category: "Technical Skills" },
              { title: "Atomic Habits - Next Chapter", type: "Reading", duration: "30m", category: "Knowledge" },
              { title: "UI Design Fundamentals", type: "Tutorial", duration: "45m", category: "Creative Skills" },
              { title: "Morning Yoga Flow", type: "Practice", duration: "20m", category: "Health" },
              { title: "JavaScript Testing Basics", type: "Course", duration: "1.5h", category: "Technical Skills" },
              { title: "Mindfulness Meditation", type: "Practice", duration: "10m", category: "Health" },
            ].map((item, i) => {
              const colors = categoryColors[item.category] || defaultColors;
              return (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-border hover:border-primary/20 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", colors.bg, colors.text)}>
                      {item.type}
                    </span>
                    <span className="text-[10px] text-muted">{item.duration}</span>
                  </div>
                  <h3 className="text-sm font-medium group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-[10px] text-muted mt-1">{item.category}</p>
                </div>
              );
            })}
          </div>
        </div>

        {showProjectModal && (
          <ProjectFormModal
            onSave={(data) => {
              addGrowthGoal(data);
              setShowProjectModal(false);
            }}
            onClose={() => setShowProjectModal(false)}
          />
        )}
      </div>
    </AppShell>
  );
}
