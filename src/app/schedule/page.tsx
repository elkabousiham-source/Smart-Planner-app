"use client";

import AppShell from "@/components/AppShell";
import FocusTimer from "@/components/FocusTimer";
import { useAppStore } from "@/lib/store";
import type { Task, TaskCategory, TaskPriority, EnergyLevel } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Clock,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  GripVertical,
  X,
  Pencil,
  Copy,
  Search,
  Timer,
  ShieldAlert,
  MoreHorizontal,
} from "lucide-react";
import { useState, useMemo } from "react";

const categoryColors: Record<TaskCategory, string> = {
  work: "bg-violet-50 text-violet-700 border-violet-100 dark:bg-violet-900/20 dark:text-violet-300 dark:border-violet-800/30",
  personal: "bg-pink-50 text-pink-700 border-pink-100 dark:bg-pink-900/20 dark:text-pink-300 dark:border-pink-800/30",
  health: "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-800/30",
  learning: "bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800/30",
  leisure: "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800/30",
};

const categoryPills: Record<TaskCategory, string> = {
  work: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  personal: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  health: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  learning: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  leisure: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

const priorityColors: Record<TaskPriority, string> = {
  critical: "text-red-500 font-bold",
  high: "text-orange-500 font-semibold",
  medium: "text-primary font-medium",
  low: "text-muted",
};

const priorityLabels: Record<TaskPriority, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
  low: "Low",
};

const timeSlots = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 7;
  return `${hour.toString().padStart(2, "0")}:00`;
});

const emptyTaskForm = {
  title: "",
  description: "",
  category: "work" as TaskCategory,
  priority: "medium" as TaskPriority,
  estimatedMinutes: 30,
  scheduledTime: "09:00",
  energyRequired: 3 as EnergyLevel,
};

function TaskFormModal({
  mode,
  initial,
  onSave,
  onClose,
}: {
  mode: "add" | "edit";
  initial: typeof emptyTaskForm;
  onSave: (data: typeof emptyTaskForm) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState(initial);

  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card rounded-2xl border border-border p-6 w-full max-w-md animate-fade-in shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">
            {mode === "add" ? "Add New Task" : "Edit Task"}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-hover">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-muted mb-1 block">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
              placeholder="What needs to be done?"
              autoFocus
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted mb-1 block">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary resize-none h-20"
              placeholder="Optional details..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as TaskCategory })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
              >
                <option value="work">Work</option>
                <option value="personal">Personal</option>
                <option value="health">Health</option>
                <option value="learning">Learning</option>
                <option value="leisure">Leisure</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as TaskPriority })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
              >
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Time</label>
              <select
                value={form.scheduledTime}
                onChange={(e) => setForm({ ...form, scheduledTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Duration (min)</label>
              <input
                type="number"
                value={form.estimatedMinutes}
                onChange={(e) => setForm({ ...form, estimatedMinutes: parseInt(e.target.value) || 15 })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary"
                min={5}
                max={480}
                step={5}
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted mb-1 block">
              Energy Required: {form.energyRequired}/5
            </label>
            <div className="flex gap-2">
              {([1, 2, 3, 4, 5] as EnergyLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() => setForm({ ...form, energyRequired: level })}
                  className={cn(
                    "flex-1 h-8 rounded-lg border transition-all text-xs font-medium",
                    form.energyRequired >= level
                      ? "bg-primary text-white border-primary"
                      : "bg-background border-border text-muted"
                  )}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              if (!form.title.trim()) return;
              onSave(form);
            }}
            disabled={!form.title.trim()}
            className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mode === "add" ? "Add Task" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

function TaskActionMenu({
  task,
  onEdit,
  onDuplicate,
  onDelete,
}: {
  task: Task;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-1 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground transition-colors"
      >
        <MoreHorizontal size={14} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-8 z-50 bg-card rounded-xl border border-border shadow-xl py-1 w-36 animate-fade-in">
            <button
              onClick={() => { onEdit(); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-surface-hover transition-colors"
            >
              <Pencil size={12} /> Edit task
            </button>
            <button
              onClick={() => { onDuplicate(); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-surface-hover transition-colors"
            >
              <Copy size={12} /> Duplicate
            </button>
            <div className="border-t border-border my-1" />
            <button
              onClick={() => { onDelete(); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-danger hover:bg-danger/5 transition-colors"
            >
              <Trash2 size={12} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function SchedulePage() {
  const { tasks, toggleTask, deleteTask, addTask, editTask, duplicateTask, autoReschedule, currentMood, currentEnergy, getBurnoutRisk } = useAppStore();
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | TaskCategory>("all");
  const [search, setSearch] = useState("");
  const [showTimer, setShowTimer] = useState(false);
  const [showBurnout, setShowBurnout] = useState(true);

  const burnout = getBurnoutRisk();

  const searchedTasks = useMemo(() => {
    let result = tasks;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q) || t.category.includes(q)
      );
    }
    if (filter !== "all") result = result.filter((t) => t.category === filter);
    return result;
  }, [tasks, search, filter]);

  const scheduledTasks = searchedTasks
    .filter((t) => t.scheduledTime)
    .sort((a, b) => (a.scheduledTime! > b.scheduledTime! ? 1 : -1));
  const unscheduledTasks = searchedTasks.filter((t) => !t.scheduledTime);

  const completedCount = tasks.filter((t) => t.completed).length;
  const rescheduledCount = tasks.filter((t) => t.rescheduledCount > 0).length;
  const totalMinutes = tasks.filter((t) => !t.completed).reduce((s, t) => s + t.estimatedMinutes, 0);

  const openAdd = () => {
    setEditingTaskId(null);
    setModalMode("add");
  };

  const openEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setModalMode("edit");
  };

  const handleSave = (data: typeof emptyTaskForm) => {
    if (modalMode === "add") {
      addTask(data);
    } else if (modalMode === "edit" && editingTaskId) {
      editTask(editingTaskId, data);
    }
    setModalMode(null);
    setEditingTaskId(null);
  };

  const editingTask = editingTaskId ? tasks.find((t) => t.id === editingTaskId) : null;
  const modalInitial = editingTask
    ? {
      title: editingTask.title,
      description: editingTask.description || "",
      category: editingTask.category,
      priority: editingTask.priority,
      estimatedMinutes: editingTask.estimatedMinutes,
      scheduledTime: editingTask.scheduledTime || "09:00",
      energyRequired: editingTask.energyRequired,
    }
    : emptyTaskForm;

  const renderTaskCard = (task: Task, variant: "timeline" | "deferred" = "timeline") => (
    <div
      key={task.id}
      className={cn(
        "flex items-center gap-3 p-3 rounded-xl border transition-all group",
        task.completed ? "opacity-60" : "shadow-sm",
        variant === "timeline" ? categoryColors[task.category] : "bg-surface border-border hover:border-primary/20"
      )}
    >
      {variant === "deferred" && <GripVertical size={14} className="text-muted shrink-0" />}
      <button onClick={() => toggleTask(task.id)} className="shrink-0">
        {task.completed ? (
          <CheckCircle2 size={18} className="text-success" />
        ) : (
          <Circle size={18} className="text-muted hover:text-primary transition-colors" />
        )}
      </button>
      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => openEdit(task)}>
        <div className="flex items-center gap-2">
          <span className={cn("text-sm font-semibold truncate", task.completed && "line-through")}>
            {task.title}
          </span>
          {task.rescheduledCount > 0 && <RefreshCw size={10} className="text-warning shrink-0" />}
        </div>
        {task.description && (
          <p className="text-[11px] text-muted truncate mt-0.5">{task.description}</p>
        )}
        <div className="flex items-center gap-2 mt-1.5 overflow-hidden">
          <Clock size={10} className="text-muted shrink-0" />
          <span className="text-[11px] text-muted shrink-0">{task.estimatedMinutes}m</span>
          <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0", categoryPills[task.category])}>
            {task.category}
          </span>
          <span className={cn("text-[11px] font-medium shrink-0", priorityColors[task.priority])}>
            {priorityLabels[task.priority]}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <div className="flex gap-0.5 mr-1 hidden sm:flex">
          {Array.from({ length: 5 }).map((_, j) => (
            <div
              key={j}
              className={cn("w-1 h-3 rounded-full", j < task.energyRequired ? "bg-primary/60" : "bg-border")}
            />
          ))}
        </div>
        <TaskActionMenu
          task={task}
          onEdit={() => openEdit(task)}
          onDuplicate={() => duplicateTask(task.id)}
          onDelete={() => deleteTask(task.id)}
        />
      </div>
    </div>
  );

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Intelligent Schedule</h1>
            <p className="text-muted text-sm">AI-optimized for your energy and priorities</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowTimer(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border text-muted hover:text-primary hover:border-primary/30 transition-colors text-sm font-medium"
            >
              <Timer size={14} />
              Focus
            </button>
            <button
              onClick={autoReschedule}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium"
            >
              <Sparkles size={14} />
              AI Optimize
            </button>
            <button
              onClick={openAdd}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary-dark transition-colors text-sm font-medium shadow-md shadow-primary/25"
            >
              <Plus size={14} />
              Add Task
            </button>
          </div>
        </div>

        {/* Burnout Alert */}
        {burnout.level !== "low" && showBurnout && (
          <div
            className={cn(
              "flex items-start gap-3 p-4 rounded-xl border",
              burnout.level === "high"
                ? "bg-danger/5 border-danger/20"
                : "bg-warning/5 border-warning/20"
            )}
          >
            <ShieldAlert
              size={18}
              className={cn("mt-0.5 shrink-0", burnout.level === "high" ? "text-danger" : "text-warning")}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold">
                  {burnout.level === "high" ? "High Burnout Risk Detected" : "Moderate Burnout Risk"}
                </p>
                <span
                  className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                    burnout.level === "high" ? "bg-danger/10 text-danger" : "bg-warning/10 text-warning"
                  )}
                >
                  {burnout.level}
                </span>
              </div>
              <ul className="mt-1.5 space-y-0.5">
                {burnout.reasons.map((r, i) => (
                  <li key={i} className="text-xs text-muted flex items-start gap-1.5">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="text-xs mt-2 font-medium">
                {burnout.level === "high"
                  ? "Consider switching to Recovery mode and taking a break. Your health matters."
                  : "Try reducing your workload or taking short breaks between tasks."}
              </p>
            </div>
            <button onClick={() => setShowBurnout(false)} className="p-1 text-muted hover:text-foreground">
              <X size={14} />
            </button>
          </div>
        )}

        {/* AI Notice */}
        {(currentMood === "stressed" || currentMood === "tired" || currentEnergy <= 2) && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-warning/10 border border-warning/20">
            <AlertTriangle size={18} className="text-warning mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium">Schedule adjusted for your current state</p>
              <p className="text-xs text-muted mt-1">
                You&apos;re feeling {currentMood} with energy level {currentEnergy}/5. High-energy tasks have been pushed
                later or deferred. Click &quot;AI Optimize&quot; to auto-reschedule.
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="text-2xl font-bold text-primary">{completedCount}</div>
            <div className="text-xs text-muted">Completed</div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="text-2xl font-bold text-warning">{tasks.length - completedCount}</div>
            <div className="text-xs text-muted">Remaining</div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="text-2xl font-bold text-accent">{rescheduledCount}</div>
            <div className="text-xs text-muted">Rescheduled</div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="text-2xl font-bold text-success">{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</div>
            <div className="text-xs text-muted">Work Left</div>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks by title, description, or category..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-border bg-card text-sm focus:outline-none focus:border-primary"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                <X size={12} />
              </button>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["all", "work", "personal", "health", "learning", "leisure"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-colors capitalize",
                  filter === cat ? "bg-primary text-white" : "bg-card border border-border text-muted hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Search results count */}
        {(search || filter !== "all") && (
          <p className="text-xs text-muted">
            Showing {searchedTasks.length} of {tasks.length} tasks
            {search && <> matching &quot;{search}&quot;</>}
          </p>
        )}

        {/* Timeline View */}
        <div className="bg-card rounded-2xl border border-border p-5">
          <h2 className="font-semibold text-lg mb-4">Timeline</h2>
          <div className="space-y-1">
            {timeSlots.map((slot) => {
              const slotTasks = scheduledTasks.filter((t) => t.scheduledTime === slot);
              return (
                <div key={slot} className="flex gap-4 min-h-[40px]">
                  <div className="w-14 text-xs font-mono text-muted pt-2 shrink-0">{slot}</div>
                  <div className="flex-1 min-w-0 border-l-2 border-border pl-4 pb-2">
                    {slotTasks.length > 0 ? (
                      <div className="space-y-2">
                        {slotTasks.map((task) => renderTaskCard(task, "timeline"))}
                      </div>
                    ) : (
                      <div className="h-1 bg-border/50 rounded-full mt-4" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unscheduled Tasks */}
        {unscheduledTasks.length > 0 && (
          <div className="bg-card rounded-2xl border border-border p-5">
            <h2 className="font-semibold text-lg mb-4">
              Deferred Tasks
              <span className="text-xs text-muted font-normal ml-2">
                Tasks moved due to energy/mood adjustments
              </span>
            </h2>
            <div className="space-y-2">
              {unscheduledTasks.map((task) => renderTaskCard(task, "deferred"))}
            </div>
          </div>
        )}

        {/* Task Form Modal */}
        {modalMode && (
          <TaskFormModal
            mode={modalMode}
            initial={modalInitial}
            onSave={handleSave}
            onClose={() => { setModalMode(null); setEditingTaskId(null); }}
          />
        )}

        {/* Focus Timer */}
        {showTimer && <FocusTimer onClose={() => setShowTimer(false)} />}
      </div>
    </AppShell>
  );
}
