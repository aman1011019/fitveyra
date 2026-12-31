import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Camera,
  CheckCircle2,
  Dumbbell,
  Salad,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";

export function FeatureShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-24 px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl space-y-4"
        >
          <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
            Six Core Capabilities
          </span>
          <h2 className="fv-heading text-[var(--fv-text)]">
            Designed around how people actually train.
          </h2>
          <p className="fv-body text-[var(--fv-muted)]">
            Every feature below is built and verified inside the FitVeyra Android APK—presented with
            genuine screenshots rather than generic stock imagery.
          </p>
        </motion.div>

        {/* 1. Personalized workouts — Open editorial split */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                <Dumbbell className="h-5 w-5" />
              </span>
              <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                01 · Personalized Workouts
              </span>
            </div>
            <h3 className="fv-heading text-[var(--fv-text)]">
              Daily routines shaped to your pace and space.
            </h3>
            <p className="fv-body text-[var(--fv-muted)]">
              Follow bodyweight plans adjusted for your experience level and physical comfort—with
              step-by-step posture cues, rest timers, and full offline availability.
            </p>
            <div className="grid gap-3 border-t border-[var(--fv-line)] pt-5 sm:grid-cols-2">
              {[
                "14+ equipment-free exercises",
                "Offline session drafts & timer",
                "Guided schematic demonstrations",
                "Safe limitation-aware plans",
              ].map((pt) => (
                <p key={pt} className="fv-caption flex items-center gap-2 font-medium text-[var(--fv-text)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
                  {pt}
                </p>
              ))}
            </div>
          </div>

          <div className="group flex justify-center lg:col-span-6">
            <div className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
              <PhoneFrame label="FitVeyra Movement library workout screen">
                <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                  <img
                    src="/assets/screens/workout.png"
                    alt="FitVeyra Movement library screen showing guided workout and difficulty filters"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </PhoneFrame>
            </div>
          </div>
        </motion.article>

        {/* 2. Fitness Coach — Full-width dark glass spotlight */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 sm:p-10 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#FF5911]/12 blur-[90px]"
          />
          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            <div className="group flex justify-center lg:order-1 lg:col-span-5">
              <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                <PhoneFrame label="FitVeyra Coach screen">
                  <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                    <img
                      src="/assets/screens/coach.png"
                      alt="FitVeyra Coach interface with specialist role pills and sample questions"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </PhoneFrame>
              </div>
            </div>

            <div className="space-y-6 lg:order-2 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                  02 · Fitness Coach
                </span>
              </div>
              <h3 className="fv-heading text-[var(--fv-text)]">
                One conversation routed across six coaching perspectives.
              </h3>
              <p className="fv-body text-[var(--fv-muted)]">
                Ask about home workouts, affordable protein ideas, or staying consistent. Questions
                route through specialized coaching modes paired with a separate health-safety
                review layer.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["Auto", "Fitness Coach", "Nutrition", "Motivation", "Analytics", "Safety Review"].map(
                  (role, idx) => (
                    <span
                      key={role}
                      className={`fv-caption rounded-full px-3.5 py-1.5 font-semibold ${
                        idx === 0
                          ? "bg-[#FF5911] text-white"
                          : "border border-[var(--fv-line)] bg-[var(--fv-bg)] text-[var(--fv-text)]"
                      }`}
                    >
                      {role}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </motion.article>

        {/* 3. Smart nutrition tracking — Macro bar showcase */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                <Salad className="h-5 w-5" />
              </span>
              <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                03 · Smart Nutrition Tracking
              </span>
            </div>
            <h3 className="fv-heading text-[var(--fv-text)]">
              Transparent estimates you always review and edit.
            </h3>
            <p className="fv-body text-[var(--fv-muted)]">
              Scan a meal with your camera or search everyday dishes, then adjust calories,
              protein, carbohydrates, fats, and water intake before saving to your food diary.
            </p>

            {/* Animated macro rails */}
            <div className="space-y-3 border-t border-[var(--fv-line)] pt-5">
              {[
                { label: "Protein", target: "78 / 100 g", pct: 78, color: "#22C55E" },
                { label: "Carbs", target: "185 / 250 g", pct: 74, color: "#FF5911" },
                { label: "Hydration", target: "2.0 / 2.5 L", pct: 80, color: "#38BDF8" },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-[13px] font-medium">
                    <span className="text-[var(--fv-text)]">{bar.label}</span>
                    <span className="tabular-nums text-[var(--fv-muted)]">{bar.target}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--fv-surface-alt)]">
                    <motion.div
                      initial={reduceMotion ? { width: `${bar.pct}%` } : { width: 0 }}
                      whileInView={{ width: `${bar.pct}%` }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.75, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="group flex justify-center lg:col-span-6">
            <div className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
              <PhoneFrame label="FitVeyra Smart Nutrition scan and macro screen">
                <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                  <img
                    src="/assets/screens/scan.png"
                    alt="FitVeyra Nutrition Today dashboard showing macro rings and meal logging"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </PhoneFrame>
            </div>
          </div>
        </motion.article>

        {/* 4. Camera-assisted movement tracking — Privacy-led asymmetric block */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 border-y border-[var(--fv-line)] py-16 lg:grid-cols-12"
        >
          <div className="group flex justify-center lg:col-span-6">
            <div className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
              <PhoneFrame label="FitVeyra on-device Movement tracking screen">
                <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                  <img
                    src="/assets/screens/pose.png"
                    alt="FitVeyra Movement tracking screen with explicit consent gate and exercise chips"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </PhoneFrame>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                <Camera className="h-5 w-5" />
              </span>
              <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                04 · Camera Movement Tracking
              </span>
            </div>
            <h3 className="fv-heading text-[var(--fv-text)]">
              Rep estimation processed privately on your phone.
            </h3>
            <p className="fv-body text-[var(--fv-muted)]">
              Position your Android phone at hip height for optional movement awareness across
              Squats, Pushups, Lunges, Planks, and Jumping Jacks. Camera frames stay strictly on
              your device and are never saved or uploaded.
            </p>
            <div className="flex items-start gap-3 rounded-2xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
              <p className="fv-caption text-[var(--fv-text)]">
                Explicit consent gate before the camera starts—counts estimate movement only and are
                not medical assessments.
              </p>
            </div>
          </div>
        </motion.article>

        {/* 5. Friends, groups and challenges */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                <Users className="h-5 w-5" />
              </span>
              <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                05 · Friends, Groups &amp; Challenges
              </span>
            </div>
            <h3 className="fv-heading text-[var(--fv-text)]">
              Train alongside people you actually know.
            </h3>
            <p className="fv-body text-[var(--fv-muted)]">
              Connect via personal friend codes or QR scans, join Duo or College groups, climb
              friends leaderboards, and invite partners into LiveKit-powered Workout Studio calls.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] px-4 py-2 font-semibold text-[var(--fv-text)]">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                <Video className="h-4 w-4 text-[#FF5911]" />
                LiveKit Workout Studio ready
              </span>
              <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] px-4 py-2 font-semibold text-[var(--fv-text)]">
                Private health stats stay hidden
              </span>
            </div>
          </div>

          <div className="group flex justify-center lg:col-span-6">
            <div className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.015]">
              <PhoneFrame label="FitVeyra Community and challenges screen">
                <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                  <img
                    src="/assets/screens/community.png"
                    alt="FitVeyra Community screen with Friends, Groups, Challenges, and Leaderboard tabs"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </PhoneFrame>
            </div>
          </div>
        </motion.article>

        {/* 6. Activity and progress analytics — Editorial wide band */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="group flex justify-center lg:col-span-5">
              <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                <PhoneFrame label="FitVeyra Progress analytics screen">
                  <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                    <img
                      src="/assets/screens/analytics.png"
                      alt="FitVeyra Progress analytics screen displaying Today, This week, and This month reports"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </PhoneFrame>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                  <Activity className="h-5 w-5" />
                </span>
                <span className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                  06 · Activity &amp; Progress Analytics
                </span>
              </div>
              <h3 className="fv-heading text-[var(--fv-text)]">
                Real momentum built strictly from recorded effort.
              </h3>
              <p className="fv-body text-[var(--fv-muted)]">
                Track daily walking steps, active minutes, workout streaks, and nutrition averages
                across Today, This week, and This month—merging offline SQLite logs cleanly with
                synced records.
              </p>

              <div className="grid gap-4 border-t border-[var(--fv-line)] pt-5 sm:grid-cols-3">
                {[
                  { label: "Periods", val: "Day · Week · Month" },
                  { label: "Streaks", val: "Current & Longest" },
                  { label: "Sync Engine", val: "Local + Cloud" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="fv-caption text-[var(--fv-muted)]">{stat.label}</p>
                    <p className="fv-body font-bold text-[var(--fv-text)]">{stat.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
