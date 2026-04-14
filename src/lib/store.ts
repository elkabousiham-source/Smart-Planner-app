import { create } from "zustand";
import { persist } from "zustand/middleware";

export type MoodLevel = "energized" | "focused" | "neutral" | "tired" | "stressed" | "low";
export type EnergyLevel = 1 | 2 | 3 | 4 | 5;
export type TaskPriority = "critical" | "high" | "medium" | "low";
export type TaskCategory = "work" | "personal" | "health" | "learning" | "leisure";
export type FlowMode = "focused" | "balanced" | "recovery";

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  estimatedMinutes: number;
  scheduledTime?: string;
  completed: boolean;
  createdAt: string;
  energyRequired: EnergyLevel;
  rescheduledCount: number;
}

export interface MoodEntry {
  id: string;
  mood: MoodLevel;
  energy: EnergyLevel;
  note?: string;
  timestamp: string;
}

export interface GrowthGoal {
  id: string;
  title: string;
  category: string;
  progress: number;
  targetHours: number;
  completedHours: number;
  activities: string[];
}

export interface DailyStats {
  date: string;
  tasksCompleted: number;
  tasksTotal: number;
  focusMinutes: number;
  breakMinutes: number;
  mood: MoodLevel;
  energy: EnergyLevel;
  workHours: number;
  personalHours: number;
  learningHours: number;
  leisureHours: number;
  sleepHours: number;
}

export interface AppSettings {
  appName: string;
  appVersion: string;
  madeBy: string;
  logoTheme: "sparkles" | "leaf" | "heart" | "zap";
  isDarkMode: boolean;
}

export interface UserProfile {
  name: string;
  avatar?: string;
  weeklyGoals: {
    workHours: number;
    learningHours: number;
    exerciseHours: number;
    sleepHours: number;
  };
  interests: string[];
  currentStreak: number;
  longestStreak: number;
  totalTasksCompleted: number;
  memberSince: string;
}

interface AppState {
  // Current state
  currentMood: MoodLevel;
  currentEnergy: EnergyLevel;
  flowMode: FlowMode;

  // Data
  tasks: Task[];
  moodHistory: MoodEntry[];
  growthGoals: GrowthGoal[];
  weeklyStats: DailyStats[];
  profile: UserProfile;
  settings: AppSettings;
  isLoggedIn: boolean;

  // Focus Timer
  focusTimerActive: boolean;
  focusTimerTaskId: string | null;
  focusMinutesLogged: number;

  // Actions
  setMood: (mood: MoodLevel) => void;
  setEnergy: (energy: EnergyLevel) => void;
  setFlowMode: (mode: FlowMode) => void;
  addTask: (task: Omit<Task, "id" | "createdAt" | "rescheduledCount" | "completed">) => void;
  editTask: (id: string, updates: Partial<Omit<Task, "id" | "createdAt">>) => void;
  duplicateTask: (id: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  rescheduleTask: (id: string, newTime: string) => void;
  addMoodEntry: (entry: Omit<MoodEntry, "id" | "timestamp">) => void;
  addGrowthGoal: (goal: Omit<GrowthGoal, "id" | "progress" | "completedHours">) => void;
  updateGrowthGoal: (id: string, hours: number) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  login: () => void;
  logout: () => void;
  autoReschedule: () => void;
  startFocusTimer: (taskId: string | null) => void;
  stopFocusTimer: (minutesLogged: number) => void;
  getBurnoutRisk: () => { level: "low" | "medium" | "high"; reasons: string[] };
}

let idCounter = 0;
const generateId = () => `id_${++idCounter}_${Date.now()}`;

const today = "2026-02-18";

const defaultTasks: Task[] = [
  {
    id: "task_1",
    title: "Morning standup meeting",
    description: "Daily team sync - discuss blockers and progress",
    category: "work",
    priority: "high",
    estimatedMinutes: 30,
    scheduledTime: "09:00",
    completed: false,
    createdAt: today,
    energyRequired: 2,
    rescheduledCount: 0,
  },
  {
    id: "task_2",
    title: "Deep work: Project proposal",
    description: "Write and finalize the Q2 project proposal",
    category: "work",
    priority: "critical",
    estimatedMinutes: 120,
    scheduledTime: "10:00",
    completed: false,
    createdAt: today,
    energyRequired: 5,
    rescheduledCount: 0,
  },
  {
    id: "task_3",
    title: "Learn TypeScript generics",
    description: "Complete chapter 5 of the TypeScript handbook",
    category: "learning",
    priority: "medium",
    estimatedMinutes: 45,
    scheduledTime: "13:00",
    completed: false,
    createdAt: today,
    energyRequired: 4,
    rescheduledCount: 0,
  },
  {
    id: "task_4",
    title: "Gym - Cardio session",
    description: "30 min run + stretching",
    category: "health",
    priority: "high",
    estimatedMinutes: 60,
    scheduledTime: "17:00",
    completed: false,
    createdAt: today,
    energyRequired: 3,
    rescheduledCount: 0,
  },
  {
    id: "task_5",
    title: "Read 'Atomic Habits'",
    description: "Continue reading - chapters 7-9",
    category: "learning",
    priority: "low",
    estimatedMinutes: 30,
    scheduledTime: "20:00",
    completed: false,
    createdAt: today,
    energyRequired: 1,
    rescheduledCount: 0,
  },
  {
    id: "task_6",
    title: "Reply to client emails",
    description: "Respond to pending inquiries",
    category: "work",
    priority: "high",
    estimatedMinutes: 25,
    scheduledTime: "11:30",
    completed: false,
    createdAt: today,
    energyRequired: 2,
    rescheduledCount: 0,
  },
  {
    id: "task_7",
    title: "Cook dinner & meal prep",
    category: "personal",
    priority: "medium",
    estimatedMinutes: 45,
    scheduledTime: "18:30",
    completed: false,
    createdAt: today,
    energyRequired: 2,
    rescheduledCount: 0,
  },
  {
    id: "task_8",
    title: "Meditate & journal",
    description: "10 min guided meditation + gratitude journaling",
    category: "health",
    priority: "medium",
    estimatedMinutes: 20,
    scheduledTime: "21:00",
    completed: false,
    createdAt: today,
    energyRequired: 1,
    rescheduledCount: 0,
  },
];

const defaultMoodHistory: MoodEntry[] = [
  { id: "mood_1", mood: "focused", energy: 4, note: "Good morning energy", timestamp: "2026-02-12T09:00:00.000Z" },
  { id: "mood_2", mood: "energized", energy: 5, note: "Feeling great after exercise", timestamp: "2026-02-13T09:00:00.000Z" },
  { id: "mood_3", mood: "tired", energy: 2, note: "Didn't sleep well", timestamp: "2026-02-14T09:00:00.000Z" },
  { id: "mood_4", mood: "neutral", energy: 3, note: "Average day", timestamp: "2026-02-15T09:00:00.000Z" },
  { id: "mood_5", mood: "stressed", energy: 2, note: "Deadline pressure", timestamp: "2026-02-16T09:00:00.000Z" },
  { id: "mood_6", mood: "focused", energy: 4, note: "Productive morning", timestamp: "2026-02-17T09:00:00.000Z" },
  { id: "mood_7", mood: "energized", energy: 4, note: "Fresh start", timestamp: "2026-02-18T09:00:00.000Z" },
];

const defaultGrowthGoals: GrowthGoal[] = [
  {
    id: "goal_1",
    title: "Master TypeScript",
    category: "Technical Skills",
    progress: 65,
    targetHours: 40,
    completedHours: 26,
    activities: ["Online course", "Practice projects", "Code challenges"],
  },
  {
    id: "goal_2",
    title: "Read 12 Books This Year",
    category: "Knowledge",
    progress: 42,
    targetHours: 120,
    completedHours: 50,
    activities: ["Morning reading", "Audiobooks", "Book summaries"],
  },
  {
    id: "goal_3",
    title: "Build Fitness Habit",
    category: "Health",
    progress: 78,
    targetHours: 200,
    completedHours: 156,
    activities: ["Gym sessions", "Running", "Yoga"],
  },
  {
    id: "goal_4",
    title: "Learn UI/UX Design",
    category: "Creative Skills",
    progress: 30,
    targetHours: 60,
    completedHours: 18,
    activities: ["Figma tutorials", "Design challenges", "Portfolio projects"],
  },
];

const defaultWeeklyStats: DailyStats[] = [
  { date: "2026-02-12", tasksCompleted: 6, tasksTotal: 8, focusMinutes: 180, breakMinutes: 40, mood: "focused" as MoodLevel, energy: 4 as EnergyLevel, workHours: 6.2, personalHours: 2.5, learningHours: 1.0, leisureHours: 1.8, sleepHours: 7.5 },
  { date: "2026-02-13", tasksCompleted: 7, tasksTotal: 8, focusMinutes: 210, breakMinutes: 35, mood: "energized" as MoodLevel, energy: 5 as EnergyLevel, workHours: 5.8, personalHours: 2.8, learningHours: 1.2, leisureHours: 2.1, sleepHours: 8.0 },
  { date: "2026-02-14", tasksCompleted: 4, tasksTotal: 8, focusMinutes: 140, breakMinutes: 50, mood: "tired" as MoodLevel, energy: 2 as EnergyLevel, workHours: 6.8, personalHours: 2.2, learningHours: 0.6, leisureHours: 1.4, sleepHours: 6.5 },
  { date: "2026-02-15", tasksCompleted: 5, tasksTotal: 8, focusMinutes: 160, breakMinutes: 45, mood: "neutral" as MoodLevel, energy: 3 as EnergyLevel, workHours: 6.0, personalHours: 2.6, learningHours: 0.9, leisureHours: 1.6, sleepHours: 7.2 },
  { date: "2026-02-16", tasksCompleted: 5, tasksTotal: 8, focusMinutes: 130, breakMinutes: 55, mood: "stressed" as MoodLevel, energy: 2 as EnergyLevel, workHours: 7.1, personalHours: 2.1, learningHours: 0.7, leisureHours: 1.2, sleepHours: 6.8 },
  { date: "2026-02-17", tasksCompleted: 7, tasksTotal: 8, focusMinutes: 200, breakMinutes: 38, mood: "focused" as MoodLevel, energy: 4 as EnergyLevel, workHours: 5.9, personalHours: 2.9, learningHours: 1.1, leisureHours: 2.0, sleepHours: 7.8 },
  { date: "2026-02-18", tasksCompleted: 6, tasksTotal: 8, focusMinutes: 190, breakMinutes: 42, mood: "energized" as MoodLevel, energy: 4 as EnergyLevel, workHours: 6.0, personalHours: 2.7, learningHours: 1.0, leisureHours: 1.9, sleepHours: 7.6 },
];

const defaultProfile: UserProfile = {
  name: "Alex",
  weeklyGoals: {
    workHours: 40,
    learningHours: 5,
    exerciseHours: 4,
    sleepHours: 56,
  },
  interests: ["Programming", "Reading", "Fitness", "Design", "Cooking"],
  currentStreak: 12,
  longestStreak: 28,
  totalTasksCompleted: 347,
  memberSince: "2025-06-15",
};

const defaultSettings: AppSettings = {
  appName: "Smart Planner",
  appVersion: "1.0.0",
  madeBy: "AI",
  logoTheme: "leaf",
  isDarkMode: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentMood: "neutral",
      currentEnergy: 3,
      flowMode: "balanced",
      tasks: defaultTasks,
      moodHistory: defaultMoodHistory,
      growthGoals: defaultGrowthGoals,
      weeklyStats: defaultWeeklyStats,
      profile: defaultProfile,
      settings: defaultSettings,
      isLoggedIn: false,
      focusTimerActive: false,
      focusTimerTaskId: null,
      focusMinutesLogged: 0,

      setMood: (mood) => set({ currentMood: mood }),
      setEnergy: (energy) => set({ currentEnergy: energy }),
      setFlowMode: (mode) => set({ flowMode: mode }),

      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            { ...task, id: generateId(), createdAt: new Date().toISOString(), rescheduledCount: 0, completed: false },
          ],
        })),

      editTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),

      duplicateTask: (id) =>
        set((state) => {
          const original = state.tasks.find((t) => t.id === id);
          if (!original) return state;
          const copy = {
            ...original,
            id: generateId(),
            title: `${original.title} (copy)`,
            completed: false,
            rescheduledCount: 0,
            createdAt: new Date().toISOString(),
          };
          return { tasks: [...state.tasks, copy] };
        }),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
          profile: {
            ...state.profile,
            totalTasksCompleted: state.profile.totalTasksCompleted + (state.tasks.find((t) => t.id === id)?.completed ? -1 : 1),
          },
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      rescheduleTask: (id, newTime) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, scheduledTime: newTime, rescheduledCount: t.rescheduledCount + 1 } : t
          ),
        })),

      addMoodEntry: (entry) =>
        set((state) => ({
          moodHistory: [...state.moodHistory, { ...entry, id: generateId(), timestamp: new Date().toISOString() }],
          currentMood: entry.mood,
          currentEnergy: entry.energy,
        })),

      addGrowthGoal: (goal) =>
        set((state) => ({
          growthGoals: [
            ...state.growthGoals,
            { ...goal, id: generateId(), progress: 0, completedHours: 0 },
          ],
        })),

      updateGrowthGoal: (id, hours) =>
        set((state) => ({
          growthGoals: state.growthGoals.map((g) =>
            g.id === id
              ? { ...g, completedHours: g.completedHours + hours, progress: Math.min(100, Math.round(((g.completedHours + hours) / g.targetHours) * 100)) }
              : g
          ),
        })),

      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),

      updateSettings: (updates) =>
        set((state) => {
          const newSettings = { ...state.settings, ...updates };
          return { settings: newSettings };
        }),

      login: () => set({ isLoggedIn: true }),
      logout: () => set({ isLoggedIn: false }),

      autoReschedule: () => {
        const state = get();
        const { currentEnergy, currentMood, tasks } = state;

        const isLowEnergy = currentEnergy <= 2;
        const isStressed = currentMood === "stressed" || currentMood === "low";
        const isTired = currentMood === "tired";

        if (!isLowEnergy && !isStressed && !isTired) {
          // General Optimization for normal state: Sort tasks by priority and completion
          const priorityScore = { critical: 4, high: 3, medium: 2, low: 1 };
          const updatedTasks = [...tasks].sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            if (a.priority !== b.priority) return priorityScore[b.priority] - priorityScore[a.priority];
            return 0;
          });
          set({ tasks: updatedTasks });
          return;
        }

        const updatedTasks = tasks.map((task) => {
          if (task.completed) return task;

          if (isStressed && task.energyRequired >= 4 && task.priority !== "critical") {
            const currentHour = task.scheduledTime ? parseInt(task.scheduledTime.split(":")[0]) : 12;
            const newHour = Math.min(currentHour + 2, 20);
            return {
              ...task,
              scheduledTime: `${newHour.toString().padStart(2, "0")}:00`,
              rescheduledCount: task.rescheduledCount + 1,
            };
          }

          if (isTired && task.energyRequired >= 4 && task.priority === "low") {
            return { ...task, scheduledTime: undefined, rescheduledCount: task.rescheduledCount + 1 };
          }

          return task;
        });

        set({ tasks: updatedTasks });
      },

      startFocusTimer: (taskId) =>
        set({ focusTimerActive: true, focusTimerTaskId: taskId }),

      stopFocusTimer: (minutesLogged) =>
        set((state) => ({
          focusTimerActive: false,
          focusTimerTaskId: null,
          focusMinutesLogged: state.focusMinutesLogged + minutesLogged,
        })),

      getBurnoutRisk: () => {
        const state = get();
        const reasons: string[] = [];
        const recentMoods = state.moodHistory.slice(-5);
        const stressCount = recentMoods.filter((m) => m.mood === "stressed" || m.mood === "low" || m.mood === "tired").length;
        const avgEnergy = recentMoods.length > 0 ? recentMoods.reduce((s, m) => s + m.energy, 0) / recentMoods.length : 3;
        const incompleteTasks = state.tasks.filter((t) => !t.completed).length;
        const totalMinutes = state.tasks.filter((t) => !t.completed).reduce((s, t) => s + t.estimatedMinutes, 0);
        const criticalTasks = state.tasks.filter((t) => !t.completed && t.priority === "critical").length;
        const recentStats = state.weeklyStats.slice(-3);
        const avgWorkHours = recentStats.length > 0 ? recentStats.reduce((s, d) => s + d.workHours, 0) / recentStats.length : 6;
        const avgSleep = recentStats.length > 0 ? recentStats.reduce((s, d) => s + d.sleepHours, 0) / recentStats.length : 7;

        let score = 0;

        if (stressCount >= 3) { score += 3; reasons.push("Frequent stress/fatigue in recent check-ins"); }
        else if (stressCount >= 2) { score += 2; reasons.push("Some stress detected recently"); }

        if (avgEnergy <= 2) { score += 2; reasons.push("Consistently low energy levels"); }
        else if (avgEnergy <= 3) { score += 1; reasons.push("Below-average energy levels"); }

        if (totalMinutes > 480) { score += 2; reasons.push(`${Math.round(totalMinutes / 60)}h of pending work — heavy load`); }
        else if (totalMinutes > 360) { score += 1; reasons.push("Above-average workload today"); }

        if (criticalTasks >= 3) { score += 2; reasons.push(`${criticalTasks} critical tasks competing for attention`); }

        if (avgWorkHours > 8) { score += 2; reasons.push(`Averaging ${avgWorkHours.toFixed(1)}h work/day — above healthy limit`); }

        if (avgSleep < 6.5) { score += 2; reasons.push(`Only ${avgSleep.toFixed(1)}h avg sleep — below recommended`); }
        else if (avgSleep < 7) { score += 1; reasons.push("Slightly below optimal sleep"); }

        if (score >= 6) return { level: "high" as const, reasons };
        if (score >= 3) return { level: "medium" as const, reasons };
        return { level: "low" as const, reasons };
      },
    }),
    {
      name: "smart-planner-storage",
    }
  )
);

// AI helper functions
export function getAIRecommendation(mood: MoodLevel, energy: EnergyLevel): string {
  if (mood === "stressed" || mood === "low") {
    return "I notice you're feeling " + mood + ". I've lightened your schedule and moved demanding tasks later. Take it easy — your well-being comes first. 💛";
  }
  if (mood === "tired" && energy <= 2) {
    return "Low energy detected. I suggest starting with lighter tasks and taking frequent breaks. Consider a short walk or power nap if possible. 🌿";
  }
  if (mood === "energized" && energy >= 4) {
    return "You're in great shape! This is the perfect time for deep work and challenging tasks. Let's make the most of this energy! 🚀";
  }
  if (mood === "focused") {
    return "Nice focus state! I've arranged your most important tasks during your peak hours. Stay in the zone! 🎯";
  }
  return "You're doing well. I've balanced your day with a mix of tasks and breaks. Remember to stay hydrated! 💧";
}

export function getFlowModeDescription(mode: FlowMode): string {
  switch (mode) {
    case "focused":
      return "Deep work sessions with longer focus blocks and fewer interruptions";
    case "balanced":
      return "A mix of focused work, breaks, and varied activities throughout the day";
    case "recovery":
      return "Lighter schedule with more breaks, gentle tasks, and self-care time";
  }
}

export function suggestLearningActivity(interests: string[], energy: EnergyLevel): string {
  const lowEnergyActivities = ["Listen to a podcast", "Watch a short tutorial", "Review flashcards", "Read an article"];
  const highEnergyActivities = ["Work on a practice project", "Complete a coding challenge", "Write a blog post", "Build a prototype"];
  const mediumEnergyActivities = ["Read a book chapter", "Take an online lesson", "Practice a new technique", "Sketch design ideas"];

  if (energy <= 2) return lowEnergyActivities[Math.floor(Math.random() * lowEnergyActivities.length)];
  if (energy >= 4) return highEnergyActivities[Math.floor(Math.random() * highEnergyActivities.length)];
  return mediumEnergyActivities[Math.floor(Math.random() * mediumEnergyActivities.length)];
}
