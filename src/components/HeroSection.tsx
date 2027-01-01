import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Download,
  Flame,
  Footprints,
  TrendingUp,
  Zap,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";

const HEADLINE_LINES = [
  { text: "Your journey.", accent: false },
  { text: "Your strength.", accent: false },
  { text: "Your FitVeyra.", accent: true },
];

const FLOATING_STATS = [
  {
    id: "steps",
    label: "Daily steps",
    value: "7,420",
    Icon: Footprints,
    color: "#22C55E",
    floatClass: "fv-float",
    posClass: "xl:top-10 xl:right-[calc(100%+16px)]",
    delay: 0.48,
  },
  {
    id: "streak",
    label: "Workout streak",
    value: "5 days",
    Icon: Flame,
    color: "#FF5911",
    floatClass: "fv-float-delayed",
    posClass: "xl:top-44 xl:left-[calc(100%+16px)]",
    delay: 0.56,
  },
  {
    id: "calories",
    label: "Calories",
    value: "1,420 kcal",
    Icon: Zap,
    color: "#FF5911",
    floatClass: "fv-float-slow",
    posClass: "xl:bottom-36 xl:right-[calc(100%+16px)]",
    delay: 0.64,
  },
  {
    id: "minutes",
    label: "Active min",
    value: "42 min",
    Icon: Activity,
    color: "#38BDF8",
    floatClass: "fv-float",
    posClass: "xl:bottom-14 xl:left-[calc(100%+16px)]",
    delay: 0.72,
  },
  {
    id: "progress",
    label: "Weekly goal",
    value: "80%",
    Icon: TrendingUp,
    color: "#22C55E",
    floatClass: "fv-float-delayed",
    posClass: "xl:top-6 xl:left-[calc(100%+16px)]",
    delay: 0.8,
  },
];

function SplitHeadline() {
  const reduceMotion = useReducedMotion();
  let charCursor = 0;

  return (
    <h1
      aria-label="Your journey. Your strength. Your FitVeyra."
      className="fv-display text-[var(--fv-text)]"
    >
      {HEADLINE_LINES.map((line, lineIdx) => (
        <span
          key={line.text}
          aria-hidden="true"
          className={`block ${line.accent ? "text-[#FF5911]" : ""}`}
        >
          {line.text.split("").map((ch, idx) => {
            const globalIndex = charCursor++;
            if (reduceMotion) {
              return (
                <span key={`${lineIdx}-${idx}`} className="inline-block whitespace-pre">
                  {ch}
                </span>
              );
            }
            return (
              <motion.span
                key={`${lineIdx}-${idx}`}
                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.42,
                  delay: 0.22 + globalIndex * 0.018,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block whitespace-pre"
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* 2. Subtle orange ambient light emerging behind center */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="fv-ambient-glow absolute -top-20 left-1/2 h-[540px] w-full max-w-[1120px]"
        />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left editorial column */}
        <div className="flex min-w-0 flex-col items-start gap-6 lg:col-span-6">
          {/* 3. FitVeyra logo reveal */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <div className="fv-logo-tile flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl p-1.5 shadow-lg sm:h-20 sm:w-20">
              <img
                src="/assets/brand/fitveyra-logo.png"
                alt="FitVeyra official logo"
                width={72}
                height={72}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="fv-caption inline-flex w-fit items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold text-[#FF5911]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5911] opacity-65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5911]" />
                </span>
                Train Together. Grow Together.
              </span>
              <span className="fv-caption text-[var(--fv-muted)]">
                FitVeyra for Android · Version 1.0.0
              </span>
            </div>
          </motion.div>

          {/* 5. Letter-by-letter headline */}
          <SplitHeadline />

          {/* Supporting copy */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: "easeOut" }}
            className="fv-body max-w-lg text-[var(--fv-muted)]"
          >
            One place for workouts, nutrition, movement and motivation. Build stronger habits
            together.
          </motion.p>

          {/* 8. Primary Download CTA + Explore CTA */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.78, ease: "easeOut" }}
            className="flex w-full flex-col gap-4 pt-2 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#download"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF5911] px-7 text-[16px] font-semibold text-white shadow-[0_14px_36px_rgba(255,89,17,0.34)] transition-all hover:scale-[1.03] hover:bg-[#E64C09] active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              Download the App
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] px-7 text-[16px] font-semibold text-[var(--fv-text)] transition-all hover:scale-[1.03] hover:border-[#FF5911]/50 active:scale-[0.98]"
            >
              Explore FitVeyra
              <ArrowRight className="h-4 w-4 text-[#FF5911]" />
            </a>
          </motion.div>
        </div>

        {/* 6. Spring-based Smartphone Mockup + 7. Floating Fitness Stats */}
        <div className="relative flex min-w-0 flex-col items-center lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5911]/16 blur-[88px] sm:h-[420px] sm:w-[420px]"
          />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
              delay: 0.35,
            }}
            className="relative z-10 w-full max-w-[320px]"
          >
            <PhoneFrame label="Actual FitVeyra Android Home screen preview">
              <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                <img
                  src="/assets/screens/home.png"
                  alt="FitVeyra Android Home screen showing today's movement plan, weekly sessions, and bottom navigation"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </PhoneFrame>

            {/* Desktop floating stats positioned completely outside phone edges */}
            {FLOATING_STATS.map((stat) => (
              <motion.div
                key={stat.id}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: stat.delay, ease: "easeOut" }}
                className={`fv-glass ${stat.floatClass} ${stat.posClass} absolute hidden w-max items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-xl xl:flex`}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                >
                  <stat.Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="fv-caption font-bold tabular-nums text-[var(--fv-text)]">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-medium text-[var(--fv-muted)]">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tablet / mobile sample stats row (zero overlap) */}
          <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-2.5 sm:grid-cols-3 xl:hidden">
            {FLOATING_STATS.slice(0, 3).map((stat) => (
              <div
                key={stat.id}
                className="fv-glass flex items-center gap-2 rounded-2xl px-3 py-2.5"
              >
                <stat.Icon className="h-4 w-4 shrink-0" style={{ color: stat.color }} />
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-bold tabular-nums text-[var(--fv-text)]">
                    {stat.value}
                  </p>
                  <p className="truncate text-[11px] text-[var(--fv-muted)]">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="fv-caption mx-auto mt-10 max-w-6xl px-4 text-center text-[var(--fv-muted)]">
        Sample fitness stats shown around the device · Actual FitVeyra APK screen captured on
        Android
      </p>
    </section>
  );
}
