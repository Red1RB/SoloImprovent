"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dumbbell,
  Plus,
  Play,
  Square,
  Clock,
  ChevronDown,
  ChevronUp,
  Trash2,
  Star,
  X,
  Check,
} from "lucide-react";
import { useWorkouts, useWorkout, useExercises } from "@/hooks/useGym";
import { GlowCard } from "@/components/ui/GlowCard";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/LoadingSkeleton";
import { cn } from "@/utils/cn";
import type { WorkoutSet } from "@/types";
import { formatDuration, formatDate } from "@/utils/format";

export default function GymPage() {
  const { workouts, isLoading, createWorkout, isCreating, completeWorkout } = useWorkouts();
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const [workoutName, setWorkoutName] = useState("");
  const [showNameInput, setShowNameInput] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  // Timer
  useEffect(() => {
    if (!timerActive || !startTime) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000 / 60));
    }, 10000);
    return () => clearInterval(interval);
  }, [timerActive, startTime]);

  const handleStartWorkout = async () => {
    const name = workoutName.trim() || "Workout";
    const workout = await createWorkout(name);
    setActiveWorkoutId(workout.id);
    setTimerActive(true);
    setStartTime(Date.now());
    setElapsed(0);
    setShowNameInput(false);
    setWorkoutName("");
  };

  const handleFinishWorkout = () => {
    if (!activeWorkoutId) return;
    completeWorkout({ workoutId: activeWorkoutId, duration: elapsed || 1 });
    setActiveWorkoutId(null);
    setTimerActive(false);
    setStartTime(null);
    setElapsed(0);
  };

  return (
    <div className="px-4 pt-4 pb-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-white">Gym Tracker</h1>
          <p className="text-xs text-gray-500 font-mono mt-0.5">
            {workouts.length} sessions logged
          </p>
        </div>
        {!activeWorkoutId && (
          <Button
            size="sm"
            icon={<Play size={14} />}
            onClick={() => setShowNameInput(true)}
          >
            Start
          </Button>
        )}
      </div>

      {/* Start Workout Modal */}
      <AnimatePresence>
        {showNameInput && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowNameInput(false)} />
            <motion.div
              className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-shadow-100 p-5"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <h3 className="text-base font-bold text-white mb-4">Start Workout</h3>
              <Input
                label="Session Name"
                placeholder="e.g. Chest Day, Pull Day..."
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleStartWorkout()}
                autoFocus
              />
              <div className="flex gap-2 mt-4">
                <Button
                  variant="ghost"
                  size="md"
                  fullWidth
                  onClick={() => setShowNameInput(false)}
                >
                  Cancel
                </Button>
                <Button
                  size="md"
                  fullWidth
                  icon={<Play size={14} />}
                  onClick={handleStartWorkout}
                  loading={isCreating}
                >
                  Start
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Workout */}
      {activeWorkoutId && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-5"
        >
          <GlowCard glowColor="green" className="overflow-hidden">
            {/* Timer banner */}
            <div
              className="flex items-center justify-between mb-4 p-3 rounded-xl"
              style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.15)" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-xs font-mono text-neon-green font-medium">
                  ACTIVE SESSION
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-gray-400" />
                <span className="text-sm font-mono text-white font-bold">
                  {formatDuration(elapsed || 0)}
                </span>
              </div>
            </div>

            {/* Active workout exercises */}
            <ActiveWorkoutPanel
              workoutId={activeWorkoutId}
              onFinish={handleFinishWorkout}
            />
          </GlowCard>
        </motion.div>
      )}

      {/* Past Workouts */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-3">Past Sessions</h3>

        {isLoading ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-20 rounded-2xl" />
            ))}
          </div>
        ) : workouts.filter((w) => w.completedAt).length > 0 ? (
          <div className="space-y-3">
            {workouts
              .filter((w) => w.completedAt)
              .slice(0, 10)
              .map((workout, i) => (
                <motion.div
                  key={workout.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <GlowCard glowColor="none" className="!p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-void-900/60 flex items-center justify-center shrink-0">
                        <Dumbbell size={18} className="text-void-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm text-white truncate">
                          {workout.name}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] font-mono text-gray-500">
                            {formatDate(workout.startedAt)}
                          </span>
                          {workout.duration && (
                            <>
                              <span className="text-gray-700">·</span>
                              <span className="text-[10px] font-mono text-gray-500">
                                {formatDuration(workout.duration)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm font-bold text-yellow-400 font-mono">
                          +{workout.xpEarned}
                        </div>
                        <div className="text-[10px] text-yellow-400/60 font-mono">XP</div>
                      </div>
                    </div>
                  </GlowCard>
                </motion.div>
              ))}
          </div>
        ) : (
          <GlowCard glowColor="none" className="text-center py-10">
            <div className="text-4xl mb-3">🏋️</div>
            <p className="text-white font-medium mb-1">No workouts logged yet</p>
            <p className="text-sm text-gray-500">
              Start a session to track your first workout
            </p>
          </GlowCard>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Active Workout Panel
// ────────────────────────────────────────────────────────────
function ActiveWorkoutPanel({
  workoutId,
  onFinish,
}: {
  workoutId: string;
  onFinish: () => void;
}) {
  const { workout, isLoading, addExercise, addSet, deleteSet, isAddingExercise } =
    useWorkout(workoutId);
  const { exercises } = useExercises();
  const [showExercisePicker, setShowExercisePicker] = useState(false);
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null);
  const [setInput, setSetInput] = useState({ weight: "", reps: "" });

  const categories = [...new Set(exercises.map((e) => e.category))];

  if (isLoading) return <Skeleton className="h-40 rounded-xl" />;

  const workoutExercises = workout?.exercises ?? [];

  return (
    <div>
      {/* Exercise list */}
      <div className="space-y-3 mb-4">
        {workoutExercises.map((we) => (
          <div
            key={we.id}
            className="rounded-xl bg-white/3 border border-white/5 overflow-hidden"
          >
            {/* Exercise header */}
            <button
              onClick={() =>
                setExpandedExercise(expandedExercise === we.id ? null : we.id)
              }
              className="w-full flex items-center gap-3 p-3"
            >
              <div className="flex-1 text-left">
                <div className="text-sm font-medium text-white">
                  {we.exercise?.name}
                </div>
                <div className="text-xs text-gray-500">
                  {we.sets.length} set{we.sets.length !== 1 ? "s" : ""}
                </div>
              </div>
              {we.sets.some((s) => s.isPR) && (
                <Star size={14} className="text-yellow-400" />
              )}
              {expandedExercise === we.id ? (
                <ChevronUp size={16} className="text-gray-500" />
              ) : (
                <ChevronDown size={16} className="text-gray-500" />
              )}
            </button>

            {/* Sets */}
            <AnimatePresence>
              {expandedExercise === we.id && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pb-3 space-y-2">
                    {/* Set rows */}
                    {we.sets.map((set) => (
                      <div
                        key={set.id}
                        className="flex items-center gap-2 text-xs font-mono"
                      >
                        <span className="text-gray-600 w-4">{set.setNumber}</span>
                        <span className="flex-1 text-gray-300">
                          {set.weight
                            ? `${set.weight}kg × ${set.reps}`
                            : `${set.reps} reps`}
                        </span>
                        {set.isPR && (
                          <span className="text-yellow-400 text-[10px]">PR!</span>
                        )}
                        <button
                          onClick={() =>
                            deleteSet({
                              workoutExerciseId: we.id,
                              setId: set.id,
                            })
                          }
                          className="p-1 rounded text-gray-600 hover:text-red-400"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}

                    {/* Add set */}
                    <div className="flex gap-2 mt-2 pt-2 border-t border-white/5">
                      <input
                        type="number"
                        placeholder="kg"
                        value={setInput.weight}
                        onChange={(e) =>
                          setSetInput((p) => ({ ...p, weight: e.target.value }))
                        }
                        className="w-16 rounded-lg bg-white/5 border border-white/10 text-xs text-white text-center px-2 py-1.5 min-h-[36px]"
                      />
                      <span className="text-gray-600 self-center">×</span>
                      <input
                        type="number"
                        placeholder="reps"
                        value={setInput.reps}
                        onChange={(e) =>
                          setSetInput((p) => ({ ...p, reps: e.target.value }))
                        }
                        className="w-16 rounded-lg bg-white/5 border border-white/10 text-xs text-white text-center px-2 py-1.5 min-h-[36px]"
                      />
                      <button
                        onClick={async () => {
                          if (!setInput.reps) return;
                          await addSet({
                            workoutExerciseId: we.id,
                            set: {
                              setNumber: we.sets.length + 1,
                              weight: setInput.weight
                                ? parseFloat(setInput.weight)
                                : undefined,
                              reps: parseInt(setInput.reps),
                            },
                          });
                          setSetInput({ weight: setInput.weight, reps: "" });
                        }}
                        className="flex-1 rounded-lg bg-void-700/60 border border-void-500/40 text-xs text-void-200 font-semibold py-1.5 min-h-[36px]"
                      >
                        + Set
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Add exercise button */}
      <Button
        variant="secondary"
        size="sm"
        fullWidth
        icon={<Plus size={14} />}
        onClick={() => setShowExercisePicker(true)}
        loading={isAddingExercise}
        className="mb-4"
      >
        Add Exercise
      </Button>

      {/* Finish button */}
      <Button
        variant="success"
        size="md"
        fullWidth
        icon={<Check size={16} />}
        onClick={onFinish}
      >
        Finish Workout
      </Button>

      {/* Exercise picker */}
      <AnimatePresence>
        {showExercisePicker && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowExercisePicker(false)}
            />
            <motion.div
              className="relative w-full max-h-[70vh] rounded-t-3xl border-t border-x border-white/10 bg-shadow-100 overflow-y-auto"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
            >
              <div className="sticky top-0 bg-shadow-100 border-b border-white/5 px-4 py-4 flex items-center justify-between">
                <h3 className="text-base font-bold text-white">
                  Choose Exercise
                </h3>
                <button
                  onClick={() => setShowExercisePicker(false)}
                  className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"
                >
                  <X size={14} className="text-gray-400" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                {categories.map((category) => (
                  <div key={category}>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-2">
                      {category}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {exercises
                        .filter((e) => e.category === category)
                        .map((exercise) => (
                          <button
                            key={exercise.id}
                            onClick={async () => {
                              await addExercise(exercise.id);
                              setExpandedExercise(null);
                              setShowExercisePicker(false);
                            }}
                            className="p-3 rounded-xl bg-white/5 border border-white/5 text-left hover:border-void-500/30 hover:bg-void-900/40 transition-all"
                          >
                            <div className="text-xs font-medium text-white truncate">
                              {exercise.name}
                            </div>
                            {exercise.muscleGroup && (
                              <div className="text-[10px] text-gray-500 mt-0.5 truncate">
                                {exercise.muscleGroup}
                              </div>
                            )}
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
