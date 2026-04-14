"use client";

import AppShell from "@/components/AppShell";
import FocusTimer from "@/components/FocusTimer";
import TaskFormModal, { emptyTaskForm } from "@/components/TaskFormModal";
import ProjectFormModal from "@/components/ProjectFormModal";
import { useAppStore, getAIRecommendation, getFlowModeDescription } from "@/lib/store";
import type { FlowMode, TaskCategory } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  Clock,
  Bell,
  Plus,
  Sparkles,
  Coffee,
  Battery,
  Zap,
  Timer,
  ShieldAlert,
  ArrowRight,
  RefreshCw,
  X,
  BatteryLow,
  BatteryMedium,
  BatteryFull,
  Code2,
  BookOpen,
  Dumbbell,
  Palette,
  Calendar as CalendarIcon,
  CheckSquare,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

/* ── pastel category pills ── */
const categoryPills: Record<TaskCategory, string> = {
  work: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  personal: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  health: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  learning: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  leisure: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

const priorityColors: Record<string, string> = {
  critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  medium: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
};

/* ── gauge chart ── */
function GaugeChart({ percentage }: { percentage: number }) {
  const radius = 70;
  const circumference = Math.PI * radius;
  const progress = (percentage / 100) * circumference;

  return (
    <div className="relative w-44 h-24">
      <svg width="176" height="96" viewBox="0 0 176 96">
        <defs>
          <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <path d="M 18 80 A 70 70 0 0 1 158 80" fill="none" stroke="var(--border-color)" strokeWidth="12" strokeLinecap="round" />
        <path
          d="M 18 80 A 70 70 0 0 1 158 80"
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={`${circumference - progress}`}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-end justify-center pb-0">
        <div className="text-center">
          <span className="text-3xl font-black">{percentage}%</span>
          <p className="text-xs text-muted font-medium">Done</p>
        </div>
      </div>
    </div>
  );
}

/* ── notification data ── */
const defaultNotifications = [
  { id: 1, title: "Task due soon", message: "Morning standup meeting starts in 30 min", time: "5m ago", read: false },
  { id: 2, title: "Goal milestone!", message: "You've reached 50% on Master TypeScript", time: "1h ago", read: false },
  { id: 3, title: "Streak reminder", message: "Keep your streak going! Complete a task today", time: "2h ago", read: true },
];

/* ── goal styles ── */
const goalStyles = [
  { icon: Code2, bg: "bg-violet-50 dark:bg-violet-900/20", bar: "bg-gradient-to-r from-violet-500 to-purple-400", color: "text-violet-500" },
  { icon: BookOpen, bg: "bg-blue-50 dark:bg-blue-900/20", bar: "bg-gradient-to-r from-blue-500 to-cyan-400", color: "text-blue-500" },
  { icon: Dumbbell, bg: "bg-emerald-50 dark:bg-emerald-900/20", bar: "bg-gradient-to-r from-emerald-500 to-teal-400", color: "text-emerald-500" },
  { icon: Palette, bg: "bg-pink-50 dark:bg-pink-900/20", bar: "bg-gradient-to-r from-pink-500 to-rose-400", color: "text-pink-500" },
];

export default function Dashboard() {
  const { tasks, currentMood, currentEnergy, flowMode, setFlowMode, toggleTask, profile, autoReschedule, weeklyStats, getBurnoutRisk, growthGoals, addTask, addGrowthGoal } =
    useAppStore();
  const [showTimer, setShowTimer] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(defaultNotifications);
  const burnout = getBurnoutRisk();
  const recommendation = getAIRecommendation(currentMood, currentEnergy);

  const todayTasks = tasks;
  const completedCount = todayTasks.filter((t) => t.completed).length;
  const totalCount = todayTasks.length;
  const completionPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const inProgressCount = todayTasks.filter((t) => !t.completed).length;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const totalFocusMinutes = useMemo(
    () => todayTasks.filter((t) => !t.completed).reduce((sum, t) => sum + t.estimatedMinutes, 0),
    [todayTasks]
  );

  const upcomingTasks = todayTasks
    .filter((t) => !t.completed && t.scheduledTime)
    .sort((a, b) => (a.scheduledTime! > b.scheduledTime! ? 1 : -1))
    .slice(0, 4);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning,";
    if (hour < 17) return "Good afternoon,";
    return "Good evening,";
  };

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* ─── Header ─── */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted text-sm font-medium">{getGreeting()}</p>
            <h1 className="text-3xl font-black bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">{profile.name}!</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-11 h-11 rounded-2xl bg-surface border border-border flex items-center justify-center hover:bg-surface-hover transition-all hover:shadow-md"
              >
                <Bell size={18} className="text-foreground" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-14 w-80 bg-surface rounded-2xl border border-border shadow-2xl shadow-primary/10 z-50 overflow-hidden animate-fade-in">
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-bold text-sm">Notifications</h3>
                    <button onClick={markAllRead} className="text-xs text-primary font-medium hover:underline">
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-sm text-muted text-center">No notifications</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className={cn("p-4 border-b border-border/50 flex gap-3 hover:bg-surface-hover transition-colors", !n.read && "bg-primary/5")}>
                          <div className={cn("w-2 h-2 rounded-full mt-2 shrink-0", !n.read ? "bg-primary" : "bg-transparent")} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold">{n.title}</p>
                            <p className="text-xs text-muted mt-0.5">{n.message}</p>
                            <p className="text-[10px] text-muted mt-1">{n.time}</p>
                          </div>
                          <button onClick={() => dismissNotification(n.id)} className="shrink-0 text-muted hover:text-foreground">
                            <X size={14} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setShowTaskModal(true)}
              className="w-11 h-11 rounded-2xl gradient-primary text-white flex items-center justify-center hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* ─── Stats Cards ─── */}
        <div className="grid grid-cols-2 gap-4">
          {/* Today Card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-5 min-h-[200px] flex flex-col border border-amber-100/50 dark:border-amber-800/30 card-hover">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center">
                <CalendarIcon size={18} />
              </div>
              <h3 className="font-bold text-sm">Today</h3>
            </div>
            <div className="space-y-2.5 flex-1">
              {upcomingTasks.slice(0, 3).map((task) => (
                <div key={task.id}>
                  <span className="text-[10px] text-muted font-medium">{task.scheduledTime}</span>
                  <p className="text-xs font-semibold leading-snug">{task.title}</p>
                </div>
              ))}
              {upcomingTasks.length === 0 && (
                <p className="text-xs text-muted">All clear! 🎉</p>
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            <div className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 rounded-2xl p-5 flex-1 flex flex-col items-center justify-center text-center border border-violet-100/50 dark:border-violet-800/30 card-hover">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center mb-2">
                <CheckSquare size={20} />
              </div>
              <p className="text-2xl font-black">{totalCount}</p>
              <p className="text-xs text-muted font-medium">Total tasks</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-4 flex items-center gap-3 border border-emerald-100/50 dark:border-emerald-800/30 card-hover">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-lg font-black leading-tight">{inProgressCount}</p>
                <p className="text-[10px] text-muted font-medium">In progress</p>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Projects ─── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black">Projects</h2>
              <p className="text-xs text-muted">Currently you have {growthGoals.length} projects</p>
            </div>
            <button onClick={() => setShowProjectModal(true)} className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
              + Add
            </button>
          </div>

          <div className="space-y-3">
            {growthGoals.map((goal, i) => {
              const style = goalStyles[i % goalStyles.length];
              return (
                <div key={goal.id} className={cn("rounded-2xl p-4 flex items-center gap-4 border border-border card-hover", style.bg)}>
                  <div className={cn("w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm", style.color)}>
                    <style.icon size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{goal.title}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-16 h-2.5 bg-white/60 dark:bg-white/10 rounded-full overflow-hidden shadow-inner">
                      <div className={cn("h-full rounded-full transition-all duration-700", style.bar)} style={{ width: `${goal.progress}%` }} />
                    </div>
                    <span className="text-xs text-muted font-bold whitespace-nowrap">{Math.round(goal.completedHours)}/{goal.targetHours}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ─── Activity Gauge ─── */}
        <div className="bg-surface rounded-2xl border border-border p-6 card-hover">
          <h2 className="text-lg font-black mb-5">Activity</h2>
          <div className="flex justify-center">
            <GaugeChart percentage={completionPercent} />
          </div>
          <div className="flex justify-center gap-6 mt-4 text-xs font-medium">
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-success" /> Done</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-primary" /> In progress</span>
            <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-border" /> To do</span>
          </div>
        </div>

        {/* ─── AI Recommendation ─── */}
        <div className="gradient-cool rounded-2xl p-5 relative overflow-hidden text-white card-hover">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative flex items-start gap-3">
            <Sparkles className="mt-0.5 shrink-0" size={20} />
            <div>
              <p className="font-medium text-sm leading-relaxed">{recommendation}</p>
              <button
                onClick={autoReschedule}
                className="mt-3 flex items-center gap-2 text-xs font-bold bg-white/20 hover:bg-white/30 rounded-xl px-4 py-2 transition-colors backdrop-blur-sm"
              >
                <RefreshCw size={12} />
                Auto-optimize
              </button>
            </div>
          </div>
        </div>

        {/* ─── Subtasks ─── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black">Subtasks</h2>
            <Link href="/schedule" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>

          <div className="bg-surface rounded-2xl border border-border overflow-hidden">
            {todayTasks.slice(0, 6).map((task, i) => (
              <div
                key={task.id}
                className={cn("flex items-center gap-3 p-4 animate-slide-in hover:bg-surface-hover transition-colors", i < 5 && "border-b border-border/50")}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <button onClick={() => toggleTask(task.id)} className="shrink-0">
                  {task.completed ? (
                    <CheckCircle2 size={22} className="text-success" />
                  ) : (
                    <Circle size={22} className="text-border hover:text-primary transition-colors" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <span className={cn("text-sm font-semibold", task.completed && "line-through text-muted")}>
                    {task.title}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-semibold", categoryPills[task.category])}>
                      {task.category}
                    </span>
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-semibold", priorityColors[task.priority])}>
                      {task.priority}
                    </span>
                  </div>
                </div>
                {task.scheduledTime && (
                  <span className="text-xs text-muted font-mono font-medium shrink-0">{task.scheduledTime}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ─── Flow Mode ─── */}
        <div className="bg-surface rounded-2xl border border-border p-5 card-hover">
          <h2 className="text-lg font-black mb-3">Flow Mode</h2>
          <div className="space-y-2">
            {(["focused", "balanced", "recovery"] as FlowMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setFlowMode(mode)}
                className={cn(
                  "w-full text-left p-3 rounded-xl border transition-all",
                  flowMode === mode
                    ? "border-primary bg-primary/5 shadow-sm shadow-primary/10"
                    : "border-border hover:border-primary/30 hover:bg-surface-hover"
                )}
              >
                <div className="flex items-center gap-2">
                  {mode === "focused" && <Zap size={14} className="text-primary" />}
                  {mode === "balanced" && <Battery size={14} className="text-success" />}
                  {mode === "recovery" && <Coffee size={14} className="text-warning" />}
                  <span className="text-sm font-semibold capitalize">{mode}</span>
                </div>
                <p className="text-[11px] text-muted mt-1">{getFlowModeDescription(mode)}</p>
              </button>
            ))}
          </div>
        </div>

        {/* ─── Burnout Risk ─── */}
        {burnout.level !== "low" && (
          <div className={cn(
            "p-4 rounded-2xl border card-hover",
            burnout.level === "high" ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800/30" : "bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800/30"
          )}>
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert size={16} className={burnout.level === "high" ? "text-danger" : "text-warning"} />
              <span className="text-sm font-bold">
                {burnout.level === "high" ? "High Burnout Risk" : "Moderate Burnout Risk"}
              </span>
            </div>
            <p className="text-xs text-muted">{burnout.reasons[0]}</p>
          </div>
        )}
      </div>

      {/* Overlay to close notifications */}
      {showNotifications && (
        <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
      )}

      {showTimer && <FocusTimer onClose={() => setShowTimer(false)} />}
      {showTaskModal && (
        <TaskFormModal
          mode="add"
          initial={emptyTaskForm}
          onSave={(data) => {
            addTask(data);
            setShowTaskModal(false);
          }}
          onClose={() => setShowTaskModal(false)}
        />
      )}
      {showProjectModal && (
        <ProjectFormModal
          onSave={(data) => {
            addGrowthGoal(data);
            setShowProjectModal(false);
          }}
          onClose={() => setShowProjectModal(false)}
        />
      )}
    </AppShell>
  );
}
