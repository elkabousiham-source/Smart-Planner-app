import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TaskCategory, TaskPriority, EnergyLevel } from "@/lib/store";

export const timeSlots = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 7;
  return `${hour.toString().padStart(2, "0")}:00`;
});

export const emptyTaskForm = {
  title: "",
  description: "",
  category: "work" as TaskCategory,
  priority: "medium" as TaskPriority,
  estimatedMinutes: 30,
  scheduledTime: "09:00",
  energyRequired: 3 as EnergyLevel,
};

export default function TaskFormModal({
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
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-card rounded-2xl border border-border p-6 w-full max-w-md animate-fade-in shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">
            {mode === "add" ? "Add New Task" : "Edit Task"}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-hover transition-colors">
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
              className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
              placeholder="What needs to be done?"
              autoFocus
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted mb-1 block">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary resize-none h-20 transition-colors"
              placeholder="Optional details..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as TaskCategory })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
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
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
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
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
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
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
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
                      ? "bg-primary text-white border-primary shadow-sm shadow-primary/20"
                      : "bg-background border-border text-muted hover:border-primary/50"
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
            className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-primary/20"
          >
            {mode === "add" ? "Add Task" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
