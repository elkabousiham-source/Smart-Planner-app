"use client";

import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Play, Pause, Square, Timer, X, RotateCcw } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";

const PRESETS = [
  { label: "Pomodoro", minutes: 25, break: 5 },
  { label: "Deep Work", minutes: 50, break: 10 },
  { label: "Quick", minutes: 15, break: 3 },
];

export default function FocusTimer({ onClose }: { onClose: () => void }) {
  const { tasks, focusTimerActive, focusTimerTaskId, startFocusTimer, stopFocusTimer } = useAppStore();
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS[0].minutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(focusTimerTaskId);
  const [totalFocusedSeconds, setTotalFocusedSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const preset = PRESETS[selectedPreset];
  const totalSeconds = isBreak ? preset.break * 60 : preset.minutes * 60;
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const incompleteTasks = tasks.filter((t) => !t.completed);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleStart = useCallback(() => {
    setIsRunning(true);
    if (!focusTimerActive) startFocusTimer(selectedTaskId);
  }, [focusTimerActive, selectedTaskId, startFocusTimer]);

  const handlePause = () => setIsRunning(false);

  const handleStop = useCallback(() => {
    setIsRunning(false);
    const minutesLogged = Math.round(totalFocusedSeconds / 60);
    if (minutesLogged > 0) stopFocusTimer(minutesLogged);
    setTotalFocusedSeconds(0);
    setSecondsLeft(preset.minutes * 60);
    setIsBreak(false);
  }, [totalFocusedSeconds, stopFocusTimer, preset.minutes]);

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(isBreak ? preset.break * 60 : preset.minutes * 60);
  };

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            if (!isBreak) {
              setTotalFocusedSeconds((t) => t + preset.minutes * 60);
              setIsBreak(true);
              return preset.break * 60;
            } else {
              setIsBreak(false);
              return preset.minutes * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, isBreak, preset]);

  const changePreset = (idx: number) => {
    if (isRunning) return;
    setSelectedPreset(idx);
    setSecondsLeft(PRESETS[idx].minutes * 60);
    setIsBreak(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card rounded-2xl border border-border p-6 w-full max-w-sm animate-fade-in shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Timer size={18} className="text-primary" />
            <h3 className="font-semibold text-lg">Focus Timer</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-hover text-muted">
            <X size={18} />
          </button>
        </div>

        {/* Presets */}
        <div className="flex gap-2 mb-5">
          {PRESETS.map((p, i) => (
            <button
              key={i}
              onClick={() => changePreset(i)}
              className={cn(
                "flex-1 py-2 rounded-xl text-xs font-medium transition-all border",
                selectedPreset === i
                  ? "bg-primary text-white border-primary"
                  : "border-border text-muted hover:border-primary/30"
              )}
            >
              {p.label}
              <div className="text-[10px] opacity-70">{p.minutes}m + {p.break}m</div>
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="relative flex items-center justify-center mb-5">
          <svg viewBox="0 0 120 120" className="w-44 h-44">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="6" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke={isBreak ? "#10b981" : "#6366f1"}
              strokeWidth="6"
              strokeDasharray={`${progress * 3.267} 326.7`}
              strokeLinecap="round"
              className="transition-all duration-1000 -rotate-90 origin-center"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-medium text-muted mb-1">
              {isBreak ? "Break Time" : "Focus"}
            </span>
            <span className="text-4xl font-bold font-mono">{formatTime(secondsLeft)}</span>
            {totalFocusedSeconds > 0 && (
              <span className="text-[10px] text-muted mt-1">
                {Math.round(totalFocusedSeconds / 60)}m focused today
              </span>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl border border-border text-muted hover:text-foreground hover:border-primary/30 transition-all"
          >
            <RotateCcw size={16} />
          </button>
          {isRunning ? (
            <button
              onClick={handlePause}
              className="p-4 rounded-2xl bg-warning text-white shadow-lg shadow-warning/25 hover:bg-warning/90 transition-all"
            >
              <Pause size={20} />
            </button>
          ) : (
            <button
              onClick={handleStart}
              className="p-4 rounded-2xl bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all"
            >
              <Play size={20} />
            </button>
          )}
          <button
            onClick={handleStop}
            className="p-2.5 rounded-xl border border-border text-muted hover:text-danger hover:border-danger/30 transition-all"
          >
            <Square size={16} />
          </button>
        </div>

        {/* Task Selector */}
        <div>
          <label className="text-xs font-medium text-muted mb-1.5 block">Focus on task (optional)</label>
          <select
            value={selectedTaskId || ""}
            onChange={(e) => setSelectedTaskId(e.target.value || null)}
            disabled={isRunning}
            className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary disabled:opacity-50"
          >
            <option value="">General focus session</option>
            {incompleteTasks.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
