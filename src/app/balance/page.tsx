"use client";

import AppShell from "@/components/AppShell";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Scale,
  Briefcase,
  BookOpen,
  Heart,
  Gamepad2,
  Moon,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Info,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const categoryConfig = [
  { key: "workHours", label: "Work", icon: Briefcase, color: "#6366f1", target: 7 },
  { key: "learningHours", label: "Learning", icon: BookOpen, color: "#06b6d4", target: 1 },
  { key: "personalHours", label: "Personal", icon: Heart, color: "#10b981", target: 3 },
  { key: "leisureHours", label: "Leisure", icon: Gamepad2, color: "#f59e0b", target: 2 },
  { key: "sleepHours", label: "Sleep", icon: Moon, color: "#8b5cf6", target: 8 },
];

export default function BalancePage() {
  const { weeklyStats, profile } = useAppStore();

  const todayStats = weeklyStats[weeklyStats.length - 1];

  const weeklyAvg = {
    workHours: +(weeklyStats.reduce((s, d) => s + d.workHours, 0) / 7).toFixed(1),
    learningHours: +(weeklyStats.reduce((s, d) => s + d.learningHours, 0) / 7).toFixed(1),
    personalHours: +(weeklyStats.reduce((s, d) => s + d.personalHours, 0) / 7).toFixed(1),
    leisureHours: +(weeklyStats.reduce((s, d) => s + d.leisureHours, 0) / 7).toFixed(1),
    sleepHours: +(weeklyStats.reduce((s, d) => s + d.sleepHours, 0) / 7).toFixed(1),
  };

  const totalToday = todayStats
    ? todayStats.workHours + todayStats.learningHours + todayStats.personalHours + todayStats.leisureHours + todayStats.sleepHours
    : 24;

  const pieData = todayStats
    ? categoryConfig.map((c) => ({
        name: c.label,
        value: todayStats[c.key as keyof typeof todayStats] as number,
        color: c.color,
      }))
    : [];

  const barData = weeklyStats.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
    Work: day.workHours,
    Learning: day.learningHours,
    Personal: day.personalHours,
    Leisure: day.leisureHours,
    Sleep: day.sleepHours,
  }));

  const radarData = categoryConfig.map((c) => ({
    category: c.label,
    actual: weeklyAvg[c.key as keyof typeof weeklyAvg],
    target: c.target,
  }));

  const balanceScore = () => {
    let score = 100;
    if (weeklyAvg.workHours > 8) score -= (weeklyAvg.workHours - 8) * 5;
    if (weeklyAvg.sleepHours < 7) score -= (7 - weeklyAvg.sleepHours) * 8;
    if (weeklyAvg.personalHours < 1.5) score -= 10;
    if (weeklyAvg.leisureHours < 1) score -= 10;
    if (weeklyAvg.learningHours < 0.5) score -= 5;
    return Math.max(0, Math.min(100, Math.round(score)));
  };

  const score = balanceScore();

  const insights = () => {
    const tips: { type: "warning" | "success" | "info"; message: string }[] = [];
    if (weeklyAvg.workHours > 8) tips.push({ type: "warning", message: `You're averaging ${weeklyAvg.workHours}h of work daily. Consider delegating or deprioritizing some tasks.` });
    if (weeklyAvg.sleepHours < 7) tips.push({ type: "warning", message: `Sleep average is ${weeklyAvg.sleepHours}h. Aim for 7-9 hours for optimal performance.` });
    if (weeklyAvg.sleepHours >= 7) tips.push({ type: "success", message: `Great sleep habits! Averaging ${weeklyAvg.sleepHours}h per night.` });
    if (weeklyAvg.learningHours >= 0.5) tips.push({ type: "success", message: `You're investing ${weeklyAvg.learningHours}h daily in learning. Keep it up!` });
    if (weeklyAvg.personalHours < 2) tips.push({ type: "info", message: "Try to carve out more personal time. Even 30 extra minutes makes a difference." });
    if (weeklyAvg.leisureHours < 1) tips.push({ type: "warning", message: "You need more leisure time. Rest is productive!" });
    if (tips.length === 0) tips.push({ type: "success", message: "Your life balance is looking great! Keep maintaining this rhythm." });
    return tips;
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Scale size={24} className="text-primary" />
            Work-Life Balance
          </h1>
          <p className="text-muted text-sm">Monitor and optimize how you spend your time across life areas</p>
        </div>

        {/* Balance Score */}
        <div className="gradient-cool rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-80">Balance Score</p>
              <p className="text-5xl font-bold mt-1">{score}</p>
              <p className="text-xs mt-2 opacity-70">Based on your weekly averages across all life areas</p>
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-lg font-bold"
                style={{
                  background: `conic-gradient(rgba(255,255,255,0.9) ${score * 3.6}deg, rgba(255,255,255,0.1) 0deg)`,
                }}
              >
                <span className="bg-primary rounded-full w-16 h-16 flex items-center justify-center">
                  {score >= 80 ? "😊" : score >= 60 ? "😐" : "😟"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Breakdown */}
        <div className="grid lg:grid-cols-5 gap-4">
          {categoryConfig.map((cat) => {
            const value = todayStats ? (todayStats[cat.key as keyof typeof todayStats] as number) : 0;
            const percent = totalToday > 0 ? Math.round((value / totalToday) * 100) : 0;
            return (
              <div key={cat.key} className="bg-card rounded-2xl border border-border p-4 card-hover">
                <div className="flex items-center gap-2 mb-2">
                  <cat.icon size={16} style={{ color: cat.color }} />
                  <span className="text-xs font-medium text-muted">{cat.label}</span>
                </div>
                <div className="text-xl font-bold">{value}h</div>
                <div className="mt-2 h-1.5 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${Math.min(100, (value / cat.target) * 100)}%`, backgroundColor: cat.color }}
                  />
                </div>
                <p className="text-[10px] text-muted mt-1">Target: {cat.target}h</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Pie Chart - Today */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4">Today&apos;s Distribution</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [`${value}h`, ""]}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={8}
                    formatter={(value) => <span className="text-xs">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Radar Chart - Actual vs Target */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4">Actual vs Target</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <PolarRadiusAxis tick={{ fontSize: 10 }} />
                  <Radar name="Actual" dataKey="actual" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                  <Radar name="Target" dataKey="target" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeDasharray="5 5" />
                  <Legend iconSize={8} formatter={(value) => <span className="text-xs">{value}</span>} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Weekly Stacked Bar Chart */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4">Weekly Overview</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [`${value}h`, ""]}
                />
                <Legend iconSize={8} formatter={(value) => <span className="text-xs">{value}</span>} />
                <Bar dataKey="Work" stackId="a" fill="#6366f1" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Learning" stackId="a" fill="#06b6d4" />
                <Bar dataKey="Personal" stackId="a" fill="#10b981" />
                <Bar dataKey="Leisure" stackId="a" fill="#f59e0b" />
                <Bar dataKey="Sleep" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-primary" />
            AI Balance Insights
          </h2>
          <div className="space-y-3">
            {insights().map((insight, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl",
                  insight.type === "warning" && "bg-warning/5 border border-warning/10",
                  insight.type === "success" && "bg-success/5 border border-success/10",
                  insight.type === "info" && "bg-primary/5 border border-primary/10"
                )}
              >
                {insight.type === "warning" && <AlertTriangle size={16} className="text-warning mt-0.5 shrink-0" />}
                {insight.type === "success" && <CheckCircle2 size={16} className="text-success mt-0.5 shrink-0" />}
                {insight.type === "info" && <Info size={16} className="text-primary mt-0.5 shrink-0" />}
                <p className="text-sm">{insight.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
