import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  Home,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import {
  COACH_PROMPTS,
  DEMO_EXERCISES,
  DEMO_FRIENDS,
  DEMO_GROUPS,
  DEMO_WEEKLY_ACTIVITY,
  type CoachPrompt,
} from "../data/fitveyraData";
import { PhoneFrame } from "./PhoneFrame";
import { StickFigure } from "./StickFigure";

type DemoTab = "home" | "workout" | "coach" | "community" | "progress";

const DEMO_TABS: { id: DemoTab; label: string; Icon: typeof Home; desc: string }[] = [
  { id: "home", label: "Home", Icon: Home, desc: "Today's focus, rings & weekly rhythm" },
  { id: "workout", label: "Workout", Icon: Dumbbell, desc: "Guided moves with timer controls" },
  { id: "coach", label: "Coach", Icon: Sparkles, desc: "Predefined demo coaching chat" },
  { id: "community", label: "Community", Icon: Users, desc: "Friends, expandable groups & ranks" },
  { id: "progress", label: "Progress", Icon: BarChart3, desc: "Steps, streak & weekly chart" },
];

function formatTimer(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function DemoHome({ onNavigate }: { onNavigate: (tab: DemoTab) => void }) {
  return (
    <div className="space-y-3 p-3.5 text-[#F6F6F6]">
      <div>
        <p className="text-[8px] font-bold tracking-[0.14em] text-[#A5A5A5] uppercase">
          Demo Preview
        </p>
        <p className="text-[18px] leading-tight font-bold text-white">Good evening, Alex.</p>
        <p className="text-[9.5px] text-[#A5A5A5]">5 day streak · sample profile</p>
      </div>

      {/* Today's Workout */}
      <div
        className="rounded-2xl border border-white/10 bg-[#262626] p-3"
        style={{
          backgroundImage:
            "radial-gradient(circle at 90% 10%, rgba(255,89,17,0.22), transparent 60%)",
        }}
      >
        <span className="inline-flex rounded-full bg-[#FF5911]/15 px-2 py-0.5 text-[7.5px] font-bold tracking-wider text-[#FF5911] uppercase">
          Today&apos;s Workout
        </span>
        <p className="mt-1.5 text-[14px] font-bold text-white">Full-Body Foundations</p>
        <p className="text-[9.5px] text-[#A5A5A5]">4 exercises · ~11 min · Bodyweight</p>
        <button
          type="button"
          onClick={() => onNavigate("workout")}
          className="mt-2.5 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FF5911] text-[11px] font-bold text-white transition-colors hover:bg-[#E64C09]"
        >
          <Play className="h-3 w-3 fill-current" />
          Open Workout Demo
        </button>
      </div>

      {/* Weekly Progress */}
      <div className="rounded-2xl border border-white/10 bg-[#262626] p-3">
        <div className="mb-2 flex items-center justify-between text-[10px]">
          <span className="font-bold text-white">Weekly progress</span>
          <span className="font-bold text-[#22C55E]">4 / 5 days</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-4/5 rounded-full bg-[#22C55E]" />
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[8px] font-semibold">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span
              key={`${d}-${i}`}
              className={`rounded-md py-1 ${
                [0, 1, 3, 4].includes(i)
                  ? "bg-[#22C55E]/20 text-[#22C55E]"
                  : i === 5
                    ? "bg-[#FF5911] text-white"
                    : "bg-white/5 text-[#A5A5A5]"
              }`}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {/* Daily Activity */}
      <div className="grid grid-cols-3 gap-1.5 text-center">
        {[
          { label: "Steps", val: "7,420", Icon: Footprints, color: "#22C55E" },
          { label: "Water", val: "1.8 L", Icon: Droplets, color: "#38BDF8" },
          { label: "Active", val: "42 m", Icon: Zap, color: "#A855F7" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-white/10 bg-[#262626] p-2">
            <item.Icon className="mx-auto mb-0.5 h-3.5 w-3.5" style={{ color: item.color }} />
            <p className="text-[11px] font-bold tabular-nums text-white">{item.val}</p>
            <p className="text-[8px] text-[#A5A5A5]">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Coach & Community Shortcuts */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onNavigate("coach")}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#262626] p-2.5 text-left transition-colors hover:border-[#FF5911]/50"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FF5911]/15 text-[#FF5911]">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-white">Coach</p>
            <p className="text-[8px] text-[#A5A5A5]">Try prompts</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("community")}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#262626] p-2.5 text-left transition-colors hover:border-[#22C55E]/50"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#22C55E]">
            <Users className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold text-white">Community</p>
            <p className="text-[8px] text-[#A5A5A5]">2 demo groups</p>
          </div>
        </button>
      </div>
    </div>
  );
}

function DemoWorkout() {
  const [exIndex, setExIndex] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "paused" | "completed">("idle");
  const [elapsed, setElapsed] = useState(0);

  const exercise = DEMO_EXERCISES[exIndex];

  useEffect(() => {
    if (status !== "running") return;
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  const handleSelectExercise = (idx: number) => {
    setExIndex(idx);
    setElapsed(0);
    setStatus("idle");
  };

  return (
    <div className="space-y-3 p-3.5 text-[#F6F6F6]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[8px] font-bold tracking-[0.14em] text-[#FF5911] uppercase">
            Move {exIndex + 1} of {DEMO_EXERCISES.length}
          </p>
          <p className="text-[16px] font-bold text-white">{exercise.name}</p>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[8px] font-bold uppercase ${
            status === "running"
              ? "bg-[#22C55E]/20 text-[#22C55E]"
              : status === "completed"
                ? "bg-[#FF5911]/20 text-[#FF5911]"
                : "bg-white/10 text-[#A5A5A5]"
          }`}
        >
          {status === "idle" ? "Ready" : status}
        </span>
      </div>

      {/* Exercise switcher pills */}
      <div className="flex gap-1 overflow-x-auto pb-0.5">
        {DEMO_EXERCISES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectExercise(idx)}
            className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[8.5px] font-semibold transition-colors ${
              idx === exIndex
                ? "bg-[#FF5911] text-white"
                : "border border-white/10 bg-[#262626] text-[#A5A5A5] hover:text-white"
            }`}
          >
            {item.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Stick figure stage */}
      <div className="rounded-2xl border border-white/10 bg-[#262626] p-2 text-center">
        <StickFigure
          frames={exercise.frames}
          playing={status !== "paused" && status !== "completed"}
          wall={exercise.wall}
          label={exercise.name}
          size={136}
        />
        <p className="mt-1 text-[9px] text-[#A5A5A5]">{exercise.cue}</p>
      </div>

      {/* Sets / Reps / Timer */}
      <div className="grid grid-cols-3 gap-1.5 text-center">
        <div className="rounded-xl border border-white/10 bg-[#262626] p-2">
          <p className="text-[12px] font-bold tabular-nums text-white">{exercise.reps}</p>
          <p className="text-[8px] text-[#A5A5A5]">Reps</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#262626] p-2">
          <p className="text-[12px] font-bold tabular-nums text-white">{exercise.sets}</p>
          <p className="text-[8px] text-[#A5A5A5]">Sets</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#262626] p-2">
          <p className="text-[12px] font-bold tabular-nums text-[#FF5911]">
            {formatTimer(elapsed)}
          </p>
          <p className="text-[8px] text-[#A5A5A5]">Timer</p>
        </div>
      </div>

      {status === "completed" ? (
        <div className="space-y-2 rounded-2xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-3 text-center">
          <CheckCircle2 className="mx-auto h-5 w-5 text-[#22C55E]" />
          <p className="text-[11px] font-bold text-white">
            Demo workout completed in {formatTimer(elapsed)}
          </p>
          <p className="text-[8.5px] text-[#A5A5A5]">
            No real data was saved — this is a frontend preview.
          </p>
          <button
            type="button"
            onClick={() => {
              setElapsed(0);
              setStatus("idle");
            }}
            className="inline-flex h-8 cursor-pointer items-center justify-center gap-1 rounded-full bg-white/10 px-4 text-[10px] font-semibold text-white hover:bg-white/20"
          >
            <RotateCcw className="h-3 w-3" />
            Restart demo
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1.5">
          {status === "idle" && (
            <button
              type="button"
              onClick={() => setStatus("running")}
              className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FF5911] text-[10.5px] font-bold text-white hover:bg-[#E64C09]"
            >
              <Play className="h-3 w-3 fill-current" />
              Start
            </button>
          )}
          {status === "running" && (
            <button
              type="button"
              onClick={() => setStatus("paused")}
              className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#262626] text-[10.5px] font-bold text-white hover:bg-white/10"
            >
              <Pause className="h-3 w-3" />
              Pause
            </button>
          )}
          {status === "paused" && (
            <button
              type="button"
              onClick={() => setStatus("running")}
              className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FF5911] text-[10.5px] font-bold text-white hover:bg-[#E64C09]"
            >
              <Play className="h-3 w-3 fill-current" />
              Resume
            </button>
          )}
          <button
            type="button"
            onClick={() => setStatus("completed")}
            className="flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#22C55E] text-[10.5px] font-bold text-[#14291A] hover:opacity-90"
          >
            <Check className="h-3 w-3" strokeWidth={3} />
            Complete
          </button>
        </div>
      )}
    </div>
  );
}

function DemoCoach() {
  const [messages, setMessages] = useState<
    { id: string; sender: "coach" | "user"; text: string; role?: string; note?: string }[]
  >([
    {
      id: "welcome",
      sender: "coach",
      role: "Demo Coach",
      text: "Tap any sample question below to preview how FitVeyra responds across training, consistency, and nutrition.",
      note: "Simulated responses only — not connected to a live AI backend.",
    },
  ]);

  const askPrompt = (prompt: CoachPrompt) => {
    setMessages((prev) => [
      ...prev.slice(-2),
      { id: `${prompt.id}-u-${Date.now()}`, sender: "user", text: prompt.question },
      {
        id: `${prompt.id}-c-${Date.now()}`,
        sender: "coach",
        role: prompt.role,
        text: prompt.response,
        note: prompt.note,
      },
    ]);
  };

  return (
    <div className="flex h-[440px] flex-col p-3.5 text-[#F6F6F6]">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-[8px] font-bold tracking-[0.14em] text-[#FF5911] uppercase">
            Simulated Chat
          </p>
          <p className="text-[16px] font-bold text-white">Coach Demo</p>
        </div>
        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                id: "welcome",
                sender: "coach",
                role: "Demo Coach",
                text: "Tap any sample question below to preview how FitVeyra responds across training, consistency, and nutrition.",
                note: "Simulated responses only — not connected to a live AI backend.",
              },
            ])
          }
          className="cursor-pointer rounded-full border border-white/10 bg-[#262626] px-2 py-1 text-[8px] text-[#A5A5A5] hover:text-white"
        >
          Reset
        </button>
      </div>

      {/* Message thread */}
      <div className="mb-2 flex-1 space-y-2 overflow-y-auto pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-[92%] rounded-2xl px-3 py-2 text-[9.5px] leading-relaxed ${
              msg.sender === "user"
                ? "ml-auto rounded-br-sm bg-[#FF5911] font-medium text-white"
                : "rounded-bl-sm border border-white/10 bg-[#262626] text-[#F6F6F6]"
            }`}
          >
            {msg.role && (
              <p className="mb-0.5 text-[7.5px] font-bold tracking-wider text-[#FF5911] uppercase">
                {msg.role}
              </p>
            )}
            <p>{msg.text}</p>
            {msg.note && <p className="mt-1 text-[7.5px] text-[#A5A5A5]">{msg.note}</p>}
          </div>
        ))}
      </div>

      {/* Quick prompt pills */}
      <div className="space-y-1.5 border-t border-white/10 pt-2">
        <p className="text-[8px] font-semibold tracking-wider text-[#A5A5A5] uppercase">
          Try a question
        </p>
        <div className="grid grid-cols-1 gap-1">
          {COACH_PROMPTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => askPrompt(p)}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#262626] px-2.5 py-1.5 text-left text-[9px] font-medium text-white transition-colors hover:border-[#FF5911]/60"
            >
              <span className="truncate">{p.question}</span>
              <Send className="h-3 w-3 shrink-0 text-[#FF5911]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DemoCommunity() {
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>("g1");

  return (
    <div className="h-[440px] space-y-3 overflow-y-auto p-3.5 text-[#F6F6F6]">
      <div>
        <p className="text-[8px] font-bold tracking-[0.14em] text-[#FF5911] uppercase">
          Sample Data
        </p>
        <p className="text-[16px] font-bold text-white">Better together.</p>
      </div>

      {/* Shared Challenge */}
      <div className="rounded-2xl border border-[#FF5911]/30 bg-[#FF5911]/10 p-2.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#FF5911]">
            <Trophy className="h-3 w-3" />
            Shared Challenge
          </span>
          <span className="text-[9px] font-bold tabular-nums text-white">5 / 7 days</span>
        </div>
        <p className="mt-1 text-[11px] font-bold text-white">7-Day Consistency Streak</p>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/30">
          <div className="h-full w-[71%] rounded-full bg-[#FF5911]" />
        </div>
      </div>

      {/* Groups (expandable) */}
      <div className="space-y-1.5">
        <p className="text-[8.5px] font-bold tracking-wider text-[#A5A5A5] uppercase">
          Groups (tap to expand)
        </p>
        {DEMO_GROUPS.map((group) => {
          const isOpen = expandedGroupId === group.id;
          return (
            <div key={group.id} className="rounded-2xl border border-white/10 bg-[#262626]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedGroupId(isOpen ? null : group.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 p-2.5 text-left"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-[11px] font-bold text-white">{group.name}</p>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[7px] font-semibold text-[#A5A5A5]">
                      {group.type}
                    </span>
                  </div>
                  <p className="truncate text-[8.5px] text-[#A5A5A5]">
                    {group.members.length} members · {group.progressPct}% goal
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[#FF5911]" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#A5A5A5]" />
                )}
              </button>
              {isOpen && (
                <div className="space-y-1.5 border-t border-white/10 px-2.5 pt-2 pb-2.5">
                  {group.members.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center justify-between text-[9px]"
                    >
                      <span className="font-medium text-white">
                        {member.name}{" "}
                        <span className="text-[7.5px] text-[#A5A5A5]">· {member.role}</span>
                      </span>
                      <span className="tabular-nums text-[#22C55E]">
                        {member.workouts}w · {member.streak}d
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Leaderboard */}
      <div className="rounded-2xl border border-white/10 bg-[#262626] p-2.5">
        <p className="mb-2 text-[8.5px] font-bold tracking-wider text-[#A5A5A5] uppercase">
          Demo Leaderboard
        </p>
        <div className="space-y-1.5">
          {[...DEMO_FRIENDS]
            .sort((a, b) => b.points - a.points)
            .map((friend, i) => (
              <div key={friend.id} className="flex items-center justify-between text-[9.5px]">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold ${
                      i === 0 ? "bg-[#FF5911] text-white" : "bg-white/10 text-[#F6F6F6]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="font-semibold text-white">{friend.name}</span>
                </div>
                <span className="font-bold tabular-nums text-[#FF5911]">{friend.points} pts</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function DemoProgress() {
  const maxMin = Math.max(...DEMO_WEEKLY_ACTIVITY.map((d) => d.minutes), 30);

  return (
    <div className="space-y-3 p-3.5 text-[#F6F6F6]">
      <div>
        <p className="text-[8px] font-bold tracking-[0.14em] text-[#FF5911] uppercase">
          Sample Analytics
        </p>
        <p className="text-[16px] font-bold text-white">Your momentum.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Steps (week)", value: "45,460", Icon: Footprints, color: "#22C55E" },
          { label: "Workouts", value: "5", Icon: Dumbbell, color: "#FF5911" },
          { label: "Active min", value: "111 m", Icon: Zap, color: "#A855F7" },
          { label: "Streak", value: "5 days", Icon: Flame, color: "#FF5911" },
        ].map((metric) => (
          <div key={metric.label} className="rounded-2xl border border-white/10 bg-[#262626] p-2.5">
            <metric.Icon className="mb-1 h-4 w-4" style={{ color: metric.color }} />
            <p className="text-[15px] font-bold tabular-nums text-white">{metric.value}</p>
            <p className="text-[8px] text-[#A5A5A5]">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Animated weekly activity bar chart */}
      <div className="rounded-2xl border border-white/10 bg-[#262626] p-3">
        <div className="mb-2 flex items-center justify-between text-[9.5px]">
          <span className="font-bold text-white">Weekly active minutes</span>
          <span className="text-[#22C55E]">Sample week</span>
        </div>
        <div className="grid h-32 grid-cols-7 items-end gap-1.5 pt-2">
          {DEMO_WEEKLY_ACTIVITY.map((entry, idx) => {
            const pct = entry.minutes > 0 ? Math.max(12, Math.round((entry.minutes / maxMin) * 100)) : 6;
            return (
              <div
                key={entry.day}
                className="flex h-full flex-col items-center justify-end gap-1"
              >
                <span className="text-[7px] tabular-nums text-[#A5A5A5]">
                  {entry.minutes > 0 ? `${entry.minutes}m` : "—"}
                </span>
                <div className="flex h-full w-full items-end overflow-hidden rounded-md bg-white/[0.06]">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${pct}%` }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: "easeOut" }}
                    className={`w-full rounded-md ${
                      entry.done ? "bg-[#FF5911]" : "bg-white/15"
                    }`}
                  />
                </div>
                <span className="text-[8px] font-semibold text-[#A5A5A5]">{entry.day}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-center text-[8px] text-[#A5A5A5]">
        Demonstration values only. The Android app computes charts solely from your saved records.
      </p>
    </div>
  );
}

export function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("home");
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5911]/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left selector column */}
          <div className="space-y-6 lg:col-span-6">
            <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
              Interactive App Demo
            </span>
            <h2 className="fv-display text-[var(--fv-text)]">
              Try FitVeyra before you download.
            </h2>
            <p className="fv-body text-[var(--fv-muted)]">
              Tap through five key screens inside this frontend-only preview. Start a guided
              workout timer, explore Coach prompts, expand Community groups, and inspect your
              sample weekly momentum—no sign-in required.
            </p>

            {/* Screen selector buttons */}
            <div role="tablist" aria-label="FitVeyra interactive demo screens" className="space-y-2">
              {DEMO_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-[#FF5911] bg-[var(--fv-surface)] shadow-[0_12px_32px_rgba(255,89,17,0.14)]"
                        : "border-[var(--fv-line)] bg-[var(--fv-surface)]/70 hover:border-[#FF5911]/40"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-[#FF5911] text-white"
                          : "bg-[var(--fv-surface-alt)] text-[var(--fv-text)]"
                      }`}
                    >
                      <tab.Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="fv-body font-semibold text-[var(--fv-text)]">{tab.label}</p>
                      <p className="fv-caption text-[var(--fv-muted)]">{tab.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="fv-caption rounded-xl border border-[var(--fv-line)] bg-[var(--fv-surface)] px-4 py-3 text-[var(--fv-muted)]">
              Demonstration notice: All numbers, chat responses, and workout completions in this
              preview use local sample data. No Google login, camera stream, or backend API is
              called.
            </p>
          </div>

          {/* Right interactive phone */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <PhoneFrame label="Interactive FitVeyra smartphone demonstration">
              <div className="flex min-h-[500px] flex-col justify-between bg-[#1E1E1E]">
                <div className="flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                    >
                      {activeTab === "home" && <DemoHome onNavigate={setActiveTab} />}
                      {activeTab === "workout" && <DemoWorkout />}
                      {activeTab === "coach" && <DemoCoach />}
                      {activeTab === "community" && <DemoCommunity />}
                      {activeTab === "progress" && <DemoProgress />}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Interactive bottom navigation */}
                <div
                  role="tablist"
                  aria-label="Phone demo bottom navigation"
                  className="grid grid-cols-5 border-t border-white/10 bg-[#1B1B1B] px-1 pt-2 pb-1.5"
                >
                  {DEMO_TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex cursor-pointer flex-col items-center gap-0.5 py-0.5 transition-colors ${
                          isActive ? "text-[#FF5911]" : "text-[#A5A5A5] hover:text-white"
                        }`}
                      >
                        <tab.Icon className="h-4 w-4" />
                        <span className="text-[7px] font-bold tracking-[0.04em] uppercase">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
