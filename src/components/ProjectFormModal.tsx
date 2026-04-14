import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const emptyProjectForm = {
  title: "",
  category: "Technical Skills",
  targetHours: 10,
  activities: [] as string[],
};

export default function ProjectFormModal({
  onSave,
  onClose,
}: {
  onSave: (data: typeof emptyProjectForm) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState(emptyProjectForm);
  const [activityInput, setActivityInput] = useState("");

  const handleAddActivity = () => {
    if (activityInput.trim() && !form.activities.includes(activityInput.trim())) {
      setForm({ ...form, activities: [...form.activities, activityInput.trim()] });
      setActivityInput("");
    }
  };

  const handleRemoveActivity = (activity: string) => {
    setForm({ ...form, activities: form.activities.filter((a) => a !== activity) });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-card rounded-2xl border border-border p-6 w-full max-w-md animate-fade-in shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Add New Project / Goal</h3>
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
              placeholder="e.g., Learn Next.js"
              autoFocus
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
              >
                <option value="Technical Skills">Technical</option>
                <option value="Knowledge">Knowledge</option>
                <option value="Health">Health</option>
                <option value="Creative Skills">Creative</option>
                <option value="Languages">Languages</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted mb-1 block">Target Hours</label>
              <input
                type="number"
                value={form.targetHours}
                onChange={(e) => setForm({ ...form, targetHours: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
                min={1}
                max={1000}
                step={1}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-muted mb-1 block">Activities (optional)</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={activityInput}
                onChange={(e) => setActivityInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddActivity()}
                className="flex-1 px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors"
                placeholder="e.g., Read documentation"
              />
              <button
                onClick={handleAddActivity}
                className="px-4 py-2 rounded-xl bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {form.activities.map((act) => (
                <span
                  key={act}
                  className="text-[10px] px-2 py-1 rounded-lg bg-surface-hover border border-border flex items-center gap-1"
                >
                  {act}
                  <button onClick={() => handleRemoveActivity(act)} className="text-muted hover:text-danger">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              if (!form.title.trim()) return;
              onSave(form);
            }}
            disabled={!form.title.trim() || form.targetHours <= 0}
            className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-primary/20"
          >
            Add Project
          </button>
        </div>
      </div>
    </div>
  );
}
