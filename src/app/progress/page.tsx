"use client";

import AppShell from "@/components/AppShell";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  Flame,
  CheckCircle2,
  Clock,
  Brain,
  Target,
  Award,
  Calendar,
  BarChart3,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

const moodScores: Record<string, number> = {
  energized: 5,
  focused: 4,
  neutral: 3,
  tired: 2,
  stressed: 1,
  low: 0,
};

export default function ProgressPage() {
  const { weeklyStats, moodHistory, profile, tasks, growthGoals } = useAppStore();

  const productivityData = weeklyStats.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
    completed: day.tasksCompleted,
    total: day.tasksTotal,
    rate: day.tasksTotal > 0 ? Math.round((day.tasksCompleted / day.tasksTotal) * 100) : 0,
    focus: Math.round(day.focusMinutes / 60 * 10) / 10,
  }));

  const moodData = weeklyStats.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
    mood: moodScores[day.mood] || 3,
    energy: day.energy,
  }));

  const focusData = weeklyStats.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
    focus: day.focusMinutes,
    breaks: day.breakMinutes,
  }));

  const avgCompletionRate = weeklyStats.length > 0
    ? Math.round(weeklyStats.reduce((sum, d) => sum + (d.tasksTotal > 0 ? (d.tasksCompleted / d.tasksTotal) * 100 : 0), 0) / weeklyStats.length)
    : 0;

  const avgFocusMinutes = weeklyStats.length > 0
    ? Math.round(weeklyStats.reduce((sum, d) => sum + d.focusMinutes, 0) / weeklyStats.length)
    : 0;

  const avgMood = weeklyStats.length > 0
    ? (weeklyStats.reduce((sum, d) => sum + (moodScores[d.mood] || 3), 0) / weeklyStats.length).toFixed(1)
    : "3.0";

  const totalGrowthHours = growthGoals.reduce((sum, g) => sum + g.completedHours, 0);

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 size={24} className="text-primary" />
            Progress Tracking
          </h1>
          <p className="text-muted text-sm">Your productivity trends, emotional patterns, and growth journey</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                <CheckCircle2 size={14} className="text-white" />
              </div>
              <span className="text-xs text-muted font-medium">Total Completed</span>
            </div>
            <div className="text-2xl font-bold">{profile.totalTasksCompleted}</div>
            <p className="text-[10px] text-muted mt-1">Tasks all time</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl gradient-warm flex items-center justify-center">
                <Flame size={14} className="text-white" />
              </div>
              <span className="text-xs text-muted font-medium">Current Streak</span>
            </div>
            <div className="text-2xl font-bold">{profile.currentStreak}</div>
            <p className="text-[10px] text-muted mt-1">Best: {profile.longestStreak} days</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl gradient-success flex items-center justify-center">
                <Clock size={14} className="text-white" />
              </div>
              <span className="text-xs text-muted font-medium">Avg Focus/Day</span>
            </div>
            <div className="text-2xl font-bold">{Math.round(avgFocusMinutes / 60)}h {avgFocusMinutes % 60}m</div>
            <p className="text-[10px] text-muted mt-1">This week</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl gradient-cool flex items-center justify-center">
                <Brain size={14} className="text-white" />
              </div>
              <span className="text-xs text-muted font-medium">Growth Hours</span>
            </div>
            <div className="text-2xl font-bold">{totalGrowthHours}</div>
            <p className="text-[10px] text-muted mt-1">Across {growthGoals.length} goals</p>
          </div>
        </div>

        {/* Productivity Chart */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <Target size={18} className="text-primary" />
              Task Completion Rate
            </h2>
            <span className="text-sm font-bold text-primary">{avgCompletionRate}% avg</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productivityData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                  formatter={(value) => [`${value}%`, "Completion"]}
                />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRate)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Mood & Energy Trends */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Activity size={18} className="text-secondary" />
              Mood & Energy Trends
            </h2>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={moodData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} domain={[0, 5]} />
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                  />
                  <Line type="monotone" dataKey="mood" stroke="#f472b6" strokeWidth={2} dot={{ r: 4 }} name="Mood" />
                  <Line type="monotone" dataKey="energy" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Energy" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-secondary rounded-full" />
                <span className="text-xs text-muted">Mood</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-warning rounded-full" />
                <span className="text-xs text-muted">Energy</span>
              </div>
            </div>
          </div>

          {/* Focus Time */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Clock size={18} className="text-accent" />
              Focus & Break Time
            </h2>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={focusData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "12px" }}
                    formatter={(value) => [`${value} min`, ""]}
                  />
                  <Bar dataKey="focus" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Focus" />
                  <Bar dataKey="breaks" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Breaks" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-accent rounded" />
                <span className="text-xs text-muted">Focus</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-border rounded" />
                <span className="text-xs text-muted">Breaks</span>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Goals Progress */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Award size={18} className="text-warning" />
            Growth Goals Progress
          </h2>
          <div className="space-y-4">
            {growthGoals.map((goal) => (
              <div key={goal.id} className="flex items-center gap-4">
                <div className="w-32 sm:w-44 text-sm font-medium truncate">{goal.title}</div>
                <div className="flex-1 h-4 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 gradient-primary"
                    style={{ width: `${Math.min(100, goal.progress)}%` }}
                  />
                </div>
                <span className="text-sm font-bold w-12 text-right">{goal.progress}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Award size={18} className="text-warning" />
            Achievements
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "First Task", emoji: "🎯", earned: true, description: "Completed your first task" },
              { label: "Week Warrior", emoji: "⚔️", earned: profile.currentStreak >= 7, description: "7-day streak" },
              { label: "Balance Master", emoji: "⚖️", earned: true, description: "Maintained work-life balance" },
              { label: "Growth Mindset", emoji: "🌱", earned: totalGrowthHours >= 10, description: "10+ hours of learning" },
              { label: "Focus Champion", emoji: "🧠", earned: avgFocusMinutes >= 120, description: "2h+ avg daily focus" },
              { label: "Centurion", emoji: "💯", earned: profile.totalTasksCompleted >= 100, description: "100 tasks completed" },
              { label: "Month Master", emoji: "📅", earned: profile.longestStreak >= 28, description: "28-day streak" },
              { label: "Self-Care Pro", emoji: "🧘", earned: true, description: "Regular mood check-ins" },
            ].map((achievement, i) => (
              <div
                key={i}
                className={cn(
                  "p-4 rounded-xl border text-center transition-all",
                  achievement.earned
                    ? "border-warning/20 bg-warning/5"
                    : "border-border bg-surface-hover opacity-50"
                )}
              >
                <div className="text-2xl mb-2">{achievement.emoji}</div>
                <div className="text-xs font-semibold">{achievement.label}</div>
                <div className="text-[10px] text-muted mt-0.5">{achievement.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
