"use client";

import AppShell from "@/components/AppShell";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  User,
  Settings,
  Flame,
  Award,
  CheckCircle2,
  Calendar,
  Target,
  Clock,
  BookOpen,
  Dumbbell,
  Moon,
  Briefcase,
  Tag,
  Edit3,
  Save,
  X,
  Camera,
} from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const { profile, updateProfile, growthGoals, weeklyStats, moodHistory } = useAppStore();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editGoals, setEditGoals] = useState(profile.weeklyGoals);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateProfile({ name: editName, weeklyGoals: editGoals });
    setEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProfile({ avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const memberDays = Math.floor(
    (new Date().getTime() - new Date(profile.memberSince).getTime()) / 86400000
  );

  const totalGrowthHours = growthGoals.reduce((sum, g) => sum + g.completedHours, 0);
  const totalCheckIns = moodHistory.length;

  const avgProductivity = weeklyStats.length > 0
    ? Math.round(
      weeklyStats.reduce(
        (sum, d) => sum + (d.tasksTotal > 0 ? (d.tasksCompleted / d.tasksTotal) * 100 : 0),
        0
      ) / weeklyStats.length
    )
    : 0;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in pb-20">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <User size={24} className="text-primary" />
              Your Profile
            </h1>
            <p className="text-muted text-sm">Manage your account, goals, and preferences</p>
          </div>
          <Link href="/settings" className="p-2.5 bg-card border border-border rounded-xl text-foreground hover:bg-surface-hover transition-colors shadow-sm">
            <Settings size={20} className="text-primary" />
          </Link>
        </div>

        {/* Profile Card */}
        <div className="gradient-cool rounded-2xl p-6 text-white relative overflow-hidden shadow-lg shadow-primary/10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
          <div className="relative flex items-center gap-5">
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-bold shrink-0 overflow-hidden border-2 border-white/20">
                {profile.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.avatar} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  profile.name.charAt(0).toUpperCase()
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl backdrop-blur-sm cursor-pointer"
              >
                <Camera size={20} className="text-white mb-1" />
                <span className="text-[10px] font-medium text-white">Edit</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarChange}
                accept="image/*"
                className="hidden"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <button
                  onClick={() => {
                    setEditing(!editing);
                    setEditName(profile.name);
                    setEditGoals(profile.weeklyGoals);
                  }}
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                >
                  {editing ? <X size={14} /> : <Edit3 size={14} />}
                </button>
              </div>
              <p className="text-sm opacity-80 mt-1">Smart Planner Member</p>
              <div className="flex items-center gap-4 mt-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  <span>{memberDays} days</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame size={12} />
                  <span>{profile.currentStreak} day streak</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award size={12} />
                  <span>Best: {profile.longestStreak} days</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        {editing && (
          <div className="bg-card rounded-2xl border border-border p-6 animate-fade-in">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Settings size={18} className="text-primary" />
              Edit Profile
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted mb-1 block">Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted mb-1 block flex items-center gap-1.5">
                    <Briefcase size={12} /> Weekly Work Hours
                  </label>
                  <input
                    type="number"
                    value={editGoals.workHours}
                    onChange={(e) => setEditGoals({ ...editGoals, workHours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted mb-1 block flex items-center gap-1.5">
                    <BookOpen size={12} /> Weekly Learning Hours
                  </label>
                  <input
                    type="number"
                    value={editGoals.learningHours}
                    onChange={(e) => setEditGoals({ ...editGoals, learningHours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted mb-1 block flex items-center gap-1.5">
                    <Dumbbell size={12} /> Weekly Exercise Hours
                  </label>
                  <input
                    type="number"
                    value={editGoals.exerciseHours}
                    onChange={(e) => setEditGoals({ ...editGoals, exerciseHours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted mb-1 block flex items-center gap-1.5">
                    <Moon size={12} /> Weekly Sleep Hours
                  </label>
                  <input
                    type="number"
                    value={editGoals.sleepHours}
                    onChange={(e) => setEditGoals({ ...editGoals, sleepHours: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary-dark transition-colors"
              >
                <Save size={14} />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={16} className="text-success" />
              <span className="text-xs text-muted font-medium">Tasks Completed</span>
            </div>
            <div className="text-2xl font-bold">{profile.totalTasksCompleted}</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <Target size={16} className="text-primary" />
              <span className="text-xs text-muted font-medium">Avg Productivity</span>
            </div>
            <div className="text-2xl font-bold">{avgProductivity}%</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={16} className="text-accent" />
              <span className="text-xs text-muted font-medium">Learning Hours</span>
            </div>
            <div className="text-2xl font-bold">{totalGrowthHours}</div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-4 card-hover">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-warning" />
              <span className="text-xs text-muted font-medium">Mood Check-ins</span>
            </div>
            <div className="text-2xl font-bold">{totalCheckIns}</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weekly Goals */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4">Weekly Goals</h2>
            <div className="space-y-4">
              {[
                {
                  label: "Work",
                  icon: Briefcase,
                  target: profile.weeklyGoals.workHours,
                  current: Math.round(weeklyStats.reduce((s, d) => s + d.workHours, 0)),
                  color: "#6366f1",
                },
                {
                  label: "Learning",
                  icon: BookOpen,
                  target: profile.weeklyGoals.learningHours,
                  current: Math.round(weeklyStats.reduce((s, d) => s + d.learningHours, 0) * 10) / 10,
                  color: "#06b6d4",
                },
                {
                  label: "Exercise",
                  icon: Dumbbell,
                  target: profile.weeklyGoals.exerciseHours,
                  current: Math.round(weeklyStats.reduce((s, d) => s + d.personalHours, 0) * 0.5 * 10) / 10,
                  color: "#10b981",
                },
                {
                  label: "Sleep",
                  icon: Moon,
                  target: profile.weeklyGoals.sleepHours,
                  current: Math.round(weeklyStats.reduce((s, d) => s + d.sleepHours, 0)),
                  color: "#8b5cf6",
                },
              ].map((goal) => {
                const percent = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
                return (
                  <div key={goal.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <goal.icon size={14} style={{ color: goal.color }} />
                        <span className="text-sm font-medium">{goal.label}</span>
                      </div>
                      <span className="text-xs text-muted">
                        {goal.current}h / {goal.target}h
                      </span>
                    </div>
                    <div className="h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percent}%`, backgroundColor: goal.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interests */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Tag size={18} className="text-secondary" />
              Interests
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-xl bg-primary/10 text-primary text-sm font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>

            <h3 className="font-semibold mt-6 mb-3">Active Growth Areas</h3>
            <div className="space-y-3">
              {growthGoals.map((goal) => (
                <div key={goal.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BookOpen size={14} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{goal.title}</div>
                    <div className="text-xs text-muted">{goal.category}</div>
                  </div>
                  <span className="text-xs font-bold text-primary">{goal.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="font-semibold text-lg mb-3">Smart Planner Philosophy</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
              <div className="text-xl mb-2">🌱</div>
              <h3 className="text-sm font-semibold mb-1">Always Growing</h3>
              <p className="text-xs text-muted">
                Every day is a chance to learn and improve. Small steps lead to big transformations.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-success/5 border border-success/10">
              <div className="text-xl mb-2">⚖️</div>
              <h3 className="text-sm font-semibold mb-1">Balanced Living</h3>
              <p className="text-xs text-muted">
                Productivity without burnout. Rest is not laziness — it&apos;s part of the process.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/5 border border-secondary/10">
              <div className="text-xl mb-2">💛</div>
              <h3 className="text-sm font-semibold mb-1">Self-Awareness</h3>
              <p className="text-xs text-muted">
                Understanding your emotions and energy is the key to sustainable performance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
