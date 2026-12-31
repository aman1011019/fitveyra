import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Bell,
  Check,
  Download,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  Home,
  Play,
  ScanLine,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import { HeroAthleteOrb } from "./StickFigure";

const RING_METRICS = [
  { label: "Calories", sub: "1,420 / 2,000", pct: 71, color: "#FF5911", Icon: Flame },
  { label: "Water", sub: "1.8 / 2.5 L", pct: 72, color: "#38BDF8", Icon: Droplets },
  { label: "Steps", sub: "7,420 / 8,000", pct: 93, color: "#22C55E", Icon: Footprints },
  { label: "Activity", sub: "42 / 60 min", pct: 70, color: "#A855F7", Icon: Zap },
];

const WEEK_DAYS = [
  { day: "M", num: "28", state: "done" },
  { day: "T", num: "29", state: "done" },
  { day: "W", num: "30", state: "rest" },
  { day: "T", num: "31", state: "today" },
  { day: "F", num: "1", state: "future" },
  { day: "S", num: "2", state: "future" },
  { day: "S", num: "3", state: "future" },
] as const;

function MiniRing({
  pct,
  color,
  Icon,
}: {
  pct: number;
  color: string;
  Icon: typeof Flame;
}) {
  const size = 46;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);
  return (
    <div className="relative flex h-[46px] w-[46px] items-center justify-center">
      <svg width={size} height={size} className="absolute -rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="rgba(255,255,255,0.10)"
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={offset}
          fill="none"
        />
      </svg>
      <div className="flex flex-col items-center leading-none">
        <Icon className="h-3 w-3" style={{ color }} />
        <span className="mt-0.5 text-[9px] font-bold tabular-nums text-white">{pct}%</span>
      </div>
    </div>
  );
}

/**
 * Latest FitVeyra v1.1.0 Home screen faithfully adapted from
 * apps/mobile/src/app/(tabs)/index.tsx.
 */
function LatestHomeScreenMock() {
  return (
    <div className="flex flex-col bg-[#1E1E1E] px-3 pt-2 pb-1 text-[#F6F6F6]">
      {/* Header */}
      <div className="mb-2.5 flex items-start justify-between px-0.5">
        <div>
          <p className="text-[8px] font-bold tracking-[0.14em] text-[#A5A5A5] uppercase">
            Thu, 31 Dec
          </p>
          <p className="text-[18px] leading-tight font-bold tracking-tight text-white">
            FitVeyra.
          </p>
          <p className="text-[9px] text-[#A5A5A5]">5 day streak · finish 1 workout to extend</p>
        </div>
        <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#262626]">
            <User className="h-3 w-3 text-[#F6F6F6]" />
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-[#262626]">
            <Bell className="h-3 w-3 text-[#F6F6F6]" />
          </span>
        </div>
      </div>

      {/* 1. TODAY'S FOCUS */}
      <div
        className="relative mb-2 overflow-hidden rounded-[18px] border border-white/10 bg-[#1D1C1B] p-3"
        style={{
          backgroundImage:
            "radial-gradient(circle at 86% 24%, rgba(255,89,17,0.22), transparent 56%)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#FF5911]/30 bg-[#FF5911]/15 px-2 py-0.5 text-[7px] font-extrabold tracking-[0.1em] text-[#FF5911]">
              TODAY&apos;S FOCUS
            </span>
            <p className="truncate text-[14px] leading-tight font-extrabold text-white">
              General Fitness
            </p>
            <p className="text-[9px] font-medium text-[#D4D4D8]">
              5 exercises · ~11 min · Beginner
            </p>
            <div className="flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5 text-[7.5px] text-[#A5A5A5]">
              <span className="inline-flex items-center gap-0.5">
                <Dumbbell className="h-2.5 w-2.5" /> Bodyweight
              </span>
              <span className="inline-flex items-center gap-0.5">
                <ShieldCheck className="h-2.5 w-2.5" /> Controlled form
              </span>
            </div>
          </div>
          <HeroAthleteOrb size={64} />
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          <div className="flex h-8 flex-1 items-center justify-center gap-1 rounded-full bg-[#FF5911] text-[10px] font-bold text-white">
            <Play className="h-2.5 w-2.5 fill-current" />
            Start Workout
          </div>
          <div className="flex h-8 items-center justify-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 text-[9.5px] font-semibold text-white">
            <Video className="h-2.5 w-2.5" />
            Studio
          </div>
        </div>
      </div>

      {/* 2. Four circular metric rings */}
      <div className="mb-2 grid grid-cols-4 gap-1 rounded-[16px] border border-white/10 bg-[#1D1C1B] px-1.5 py-2">
        {RING_METRICS.map((m) => (
          <div key={m.label} className="flex flex-col items-center gap-1">
            <MiniRing pct={m.pct} color={m.color} Icon={m.Icon} />
            <span className="text-[8.5px] font-semibold text-white">{m.label}</span>
            <span className="text-[6.8px] tabular-nums text-[#A5A5A5]">{m.sub}</span>
          </div>
        ))}
      </div>

      {/* 3. This Week */}
      <div
        className="mb-2 rounded-[18px] border border-white/10 bg-[#1D1C1B] p-2.5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 100%, rgba(255,89,17,0.16), transparent 55%)",
        }}
      >
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[12px] font-extrabold text-white">This Week</span>
          <span className="text-[8.5px] font-bold text-[#FF5911]">History →</span>
        </div>

        <div className="mb-2 grid grid-cols-4 gap-1 text-center">
          <div>
            <p className="text-[11px] font-extrabold tabular-nums text-white">4</p>
            <p className="text-[7px] text-[#A5A5A5]">Workouts</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tabular-nums text-white">88m</p>
            <p className="text-[7px] text-[#A5A5A5]">Active min</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tabular-nums text-white">5</p>
            <p className="text-[7px] text-[#A5A5A5]">Streak</p>
          </div>
          <div>
            <p className="text-[11px] font-extrabold tabular-nums text-[#22C55E]">80%</p>
            <p className="text-[7px] text-[#A5A5A5]">Consistency</p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {WEEK_DAYS.map((d, i) => (
            <div
              key={`${d.day}-${i}`}
              className={`flex flex-col items-center justify-between rounded-[9px] py-1.5 ${
                d.state === "today"
                  ? "bg-[#FF5911] text-white"
                  : d.state === "future"
                    ? "border border-white/5 bg-white/[0.03] opacity-45"
                    : "border border-white/10 bg-white/[0.04]"
              }`}
            >
              <span className={`text-[7px] font-semibold ${d.state === "today" ? "text-white" : "text-[#A5A5A5]"}`}>
                {d.day}
              </span>
              <span className="text-[9px] font-bold tabular-nums">{d.num}</span>
              <span className="flex h-3 items-center justify-center">
                {d.state === "today" ? (
                  <span className="h-1 w-1 rounded-full bg-white" />
                ) : d.state === "done" ? (
                  <span className="flex h-3 w-3 items-center justify-center rounded-full bg-[#22C55E]">
                    <Check className="h-2 w-2 text-white" strokeWidth={3} />
                  </span>
                ) : d.state === "rest" ? (
                  <span className="h-2 w-2 rounded-full border border-white/25" />
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Coach & Community shortcuts */}
      <div className="mb-2 grid grid-cols-2 gap-1.5">
        <div className="flex items-center gap-2 rounded-[14px] border border-white/10 bg-[#262626] p-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FF5911]/15 text-[#FF5911]">
            <Sparkles className="h-3 w-3" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-bold text-white">Coach</p>
            <p className="truncate text-[7px] text-[#22C55E]">Personalized</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-[14px] border border-white/10 bg-[#262626] p-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#22C55E]">
            <Users className="h-3 w-3" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[9px] font-bold text-white">Community</p>
            <p className="truncate text-[7px] text-[#A5A5A5]">2 active groups</p>
          </div>
        </div>
      </div>

      {/* Bottom tab bar matching _layout.tsx */}
      <div className="-mx-3 mt-1 grid grid-cols-5 border-t border-white/10 bg-[#1B1B1B] px-1 pt-1.5 pb-1 text-center">
        {[
          { label: "HOME", Icon: Home, active: true },
          { label: "WORKOUT", Icon: Dumbbell, active: false },
          { label: "SCAN", Icon: ScanLine, active: false },
          { label: "COMMUNITY", Icon: Users, active: false },
          { label: "PROFILE", Icon: User, active: false },
        ].map((tab) => (
          <div
            key={tab.label}
            className={`flex flex-col items-center gap-0.5 ${
              tab.active ? "text-[#FF5911]" : "text-[#A5A5A5]"
            }`}
          >
            <tab.Icon className="h-3.5 w-3.5" />
            <span className="text-[6.2px] font-bold tracking-[0.04em]">{tab.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 42]);
  const statLeftY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -28]);
  const statRightY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -18]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-x-clip pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient subtle orange lighting */}
      <div
        aria-hidden="true"
        className="fv-ambient-glow absolute -top-24 left-1/2 h-[560px] w-[1040px] -translate-x-1/2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-120px] h-[380px] w-[380px] rounded-full bg-[#FF5911]/10 blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex items-center gap-4"
          >
            <div className="fv-logo-tile flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-2 shadow-lg">
              <img
                src="/assets/brand/fitveyra-logo.png"
                alt="FitVeyra official logo"
                width={72}
                height={72}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 text-[12px] font-semibold text-[#FF5911]">
                <span className="h-2 w-2 rounded-full bg-[#FF5911]" aria-hidden="true" />
                Android Fitness Platform
              </span>
              <span className="fv-caption text-[var(--fv-muted)]">
                Train solo, live with friends, track what matters
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
            className="fv-display max-w-md text-[var(--fv-text)]"
          >
            Move Better.
            <br />
            Live Stronger.
            <br />
            <span className="text-[#FF5911]">Grow Together.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
            className="fv-body max-w-lg text-[var(--fv-muted)]"
          >
            Your fitness journey deserves more than a workout tracker. Meet FitVeyra — your space
            for movement, nutrition, motivation and shared progress.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="flex w-full flex-col gap-4 pt-2 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#download"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF5911] px-6 text-[16px] font-semibold text-white shadow-[0_12px_32px_rgba(255,89,17,0.32)] transition-all hover:bg-[#E64C09] active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              Download FitVeyra
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] px-6 text-[16px] font-semibold text-[var(--fv-text)] transition-all hover:border-[#FF5911]/50 active:scale-[0.98]"
            >
              Explore the App
              <ArrowRight className="h-4 w-4 text-[#FF5911]" />
            </a>
          </motion.div>

          {/* Compact capability strip */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-medium text-[var(--fv-muted)]"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#22C55E]" />
              Offline-first workouts
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#22C55E]" />
              LiveKit video sessions
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-[#22C55E]" />
              On-device camera privacy
            </span>
          </motion.div>
        </div>

        {/* Right phone showcase with floating stats */}
        <div className="relative flex justify-center lg:col-span-6">
          {/* Radial halo behind phone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5911]/16 blur-[88px]"
          />

          <motion.div
            style={{ y: phoneY }}
            initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[336px]"
          >
            <PhoneFrame label="FitVeyra latest Home screen mockup with sample preview data">
              <LatestHomeScreenMock />
            </PhoneFrame>

            {/* Floating stats strip — cleanly positioned below the phone with zero screen overlap */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <motion.div
                style={{ y: statLeftY }}
                className="fv-glass fv-float flex items-center gap-2.5 rounded-2xl p-3 shadow-lg"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF5911]/15 text-[#FF5911]">
                  <Flame className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="fv-caption truncate font-bold text-[var(--fv-text)]">
                    Sample Streak
                  </p>
                  <p className="fv-caption truncate tabular-nums text-[var(--fv-muted)]">
                    5 days active
                  </p>
                </div>
              </motion.div>

              <motion.div
                style={{ y: statRightY }}
                className="fv-glass fv-float-delayed flex items-center gap-2.5 rounded-2xl p-3 shadow-lg"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#22C55E]/15 text-[#22C55E]">
                  <Footprints className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="fv-caption truncate font-bold text-[var(--fv-text)]">
                    Daily Goal
                  </p>
                  <p className="fv-caption truncate tabular-nums text-[var(--fv-muted)]">
                    7,420 / 8k steps
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator caption */}
      <div className="mx-auto mt-12 flex max-w-6xl items-center justify-center px-4">
        <p className="fv-caption text-center text-[var(--fv-muted)]">
          Preview UI uses sample demonstration values · Based on the latest FitVeyra v1.1.0 Android Home screen
        </p>
      </div>
    </section>
  );
}
