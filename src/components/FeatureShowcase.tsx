import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Droplets,
  Flame,
  Footprints,
  Mic,
  MicOff,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { FEATURE_ITEMS } from "../data/fitveyraData";
import { PhoneFrame } from "./PhoneFrame";

function CoachFeatureMock() {
  return (
    <PhoneFrame label="FitVeyra Coach feature preview">
      <div className="space-y-3 bg-[#1E1E1E] px-3.5 pt-3 pb-4 text-[#F6F6F6]">
        <div>
          <p className="text-[8px] font-bold tracking-[0.14em] text-[#A5A5A5] uppercase">
            Your Coach
          </p>
          <p className="text-[16px] font-bold text-white">Let&apos;s work it out.</p>
          <p className="text-[9px] text-[#A5A5A5]">
            Training, nutrition, motivation, and progress in one chat.
          </p>
        </div>

        <div className="flex gap-1.5 overflow-hidden text-[8px] font-semibold">
          <span className="rounded-full bg-[#F6F6F6] px-2.5 py-1 text-[#1E1E1E]">Auto</span>
          <span className="rounded-full border border-white/10 bg-[#262626] px-2.5 py-1 text-[#A5A5A5]">
            Fitness
          </span>
          <span className="rounded-full border border-white/10 bg-[#262626] px-2.5 py-1 text-[#A5A5A5]">
            Nutrition
          </span>
          <span className="rounded-full border border-white/10 bg-[#262626] px-2.5 py-1 text-[#A5A5A5]">
            Safety
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#262626] p-3">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#FF5911]/15 text-[#FF5911]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="text-[10px] font-bold text-white">FitVeyra Coach</span>
          </div>
          <p className="text-[9px] leading-relaxed text-[#A5A5A5]">
            Every question routes to the right specialist with a separate health-safety review
            layer so guidance stays calm and practical.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#FF5911] px-3 py-2 text-[9px] font-medium text-white">
            Build me a beginner home routine with no equipment.
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-white/10 bg-[#262626] px-3 py-2 text-[9px] leading-relaxed text-[#F6F6F6]">
            Try 5 moves today: Standing march, Wall push-ups, Bodyweight squats, Glute bridges,
            and Calf stretch. Rest 45 seconds between sets.
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#262626] px-3 py-2 text-[9px] text-[#A5A5A5]">
          <span>Ask your coach anything...</span>
          <span className="rounded-full bg-[#FF5911] px-2 py-0.5 text-[8px] font-bold text-white">
            Send
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}

function LiveStudioFeatureMock() {
  return (
    <PhoneFrame label="FitVeyra LiveKit Workout Studio preview">
      <div className="space-y-3 bg-[#1E1E1E] px-3.5 pt-3 pb-4 text-[#F6F6F6]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8px] font-bold tracking-[0.14em] text-[#FF5911] uppercase">
              LiveKit Studio
            </p>
            <p className="text-[15px] font-bold text-white">Duo Workout Room</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#22C55E]/15 px-2 py-0.5 text-[8px] font-bold text-[#22C55E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            ACTIVE
          </span>
        </div>

        {/* Two video tiles */}
        <div className="grid grid-cols-2 gap-2">
          <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-[#FF5911]/40 bg-gradient-to-br from-[#2B2B2B] to-[#1A1A1A] p-2.5">
            <span className="w-fit rounded-full bg-black/55 px-2 py-0.5 text-[7.5px] font-semibold text-white">
              You
            </span>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5911]/20 ring-2 ring-[#FF5911]/50">
              <Video className="h-5 w-5 text-[#FF5911]" />
            </div>
            <div className="flex items-center justify-between text-[7.5px] text-[#A5A5A5]">
              <span>Set 2 / 2</span>
              <Mic className="h-3 w-3 text-[#22C55E]" />
            </div>
          </div>

          <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#262626] to-[#191919] p-2.5">
            <span className="w-fit rounded-full bg-black/55 px-2 py-0.5 text-[7.5px] font-semibold text-white">
              Aarav M.
            </span>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
              <Users className="h-5 w-5 text-[#F6F6F6]" />
            </div>
            <div className="flex items-center justify-between text-[7.5px] text-[#A5A5A5]">
              <span>Joined</span>
              <MicOff className="h-3 w-3 text-[#A5A5A5]" />
            </div>
          </div>
        </div>

        {/* Synchronized phase bar */}
        <div className="rounded-2xl border border-white/10 bg-[#262626] p-3">
          <div className="mb-1.5 flex items-center justify-between text-[9px]">
            <span className="font-bold text-white">Bodyweight squat</span>
            <span className="font-bold tabular-nums text-[#FF5911]">00:34</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-[#FF5911]" />
          </div>
          <p className="mt-1.5 text-[8px] text-[#A5A5A5]">
            Modes: Solo · Duo · Group · College · Adaptive quality
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-[8px] font-semibold">
          <div className="rounded-xl border border-white/10 bg-[#262626] py-2 text-center text-white">
            Mic
          </div>
          <div className="rounded-xl border border-white/10 bg-[#262626] py-2 text-center text-white">
            Camera
          </div>
          <div className="rounded-xl bg-[#EF4444]/90 py-2 text-center text-white">
            Leave
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

function ActivityFeatureMock() {
  const days = [
    { d: "M", h: 52 },
    { d: "T", h: 74 },
    { d: "W", h: 42 },
    { d: "T", h: 68 },
    { d: "F", h: 88 },
    { d: "S", h: 55 },
    { d: "S", h: 32 },
  ];

  return (
    <PhoneFrame label="FitVeyra Activity Tracking preview">
      <div className="space-y-3 bg-[#1E1E1E] px-3.5 pt-3 pb-4 text-[#F6F6F6]">
        <div>
          <p className="text-[8px] font-bold tracking-[0.14em] text-[#A5A5A5] uppercase">
            Daily Activity
          </p>
          <p className="text-[16px] font-bold text-white">Every step counts.</p>
          <p className="text-[9px] text-[#A5A5A5]">Sample daily movement overview</p>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: "Steps", val: "7,420", Icon: Footprints, color: "#22C55E" },
            { label: "Calories", val: "312 kcal", Icon: Flame, color: "#FF5911" },
            { label: "Active", val: "42 min", Icon: Zap, color: "#A855F7" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#262626] p-2.5 text-center">
              <stat.Icon className="mx-auto mb-1 h-4 w-4" style={{ color: stat.color }} />
              <p className="text-[11px] font-bold tabular-nums text-white">{stat.val}</p>
              <p className="text-[7.5px] text-[#A5A5A5]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#262626] p-3">
          <div className="mb-2 flex items-center justify-between text-[9px]">
            <span className="font-bold text-white">Weekly steps</span>
            <span className="text-[#22C55E]">Goal 8,000</span>
          </div>
          <div className="grid h-24 grid-cols-7 items-end gap-1.5">
            {days.map((item, idx) => (
              <div key={`${item.d}-${idx}`} className="flex h-full flex-col items-center justify-end gap-1">
                <div className="flex h-full w-full items-end overflow-hidden rounded-md bg-white/[0.06]">
                  <div
                    className={`w-full rounded-md ${idx === 4 ? "bg-[#FF5911]" : "bg-[#22C55E]/80"}`}
                    style={{ height: `${item.h}%` }}
                  />
                </div>
                <span className="text-[8px] font-semibold text-[#A5A5A5]">{item.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#262626] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-[#38BDF8]" />
            <div>
              <p className="text-[9.5px] font-bold text-white">Hydration synced</p>
              <p className="text-[8px] text-[#A5A5A5]">1.8 / 2.5 L logged today</p>
            </div>
          </div>
          <span className="text-[9px] font-bold tabular-nums text-[#38BDF8]">72%</span>
        </div>
      </div>
    </PhoneFrame>
  );
}

export function FeatureShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-16 max-w-2xl space-y-4"
        >
          <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
            Actual App Features
          </span>
          <h2 className="fv-display text-[var(--fv-text)]">Everything moves together.</h2>
          <p className="fv-body text-[var(--fv-muted)]">
            Every feature below is implemented inside FitVeyra on Android — built to work calmly
            together without forcing you to juggle five separate fitness apps.
          </p>
        </motion.div>

        {/* Alternating editorial showcase */}
        <div className="space-y-20 sm:space-y-24">
          {FEATURE_ITEMS.map((feature, index) => {
            const mediaFirst = feature.layout === "media-left";
            return (
              <motion.article
                key={feature.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: 0.04 }}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Text column */}
                <div
                  className={`space-y-6 lg:col-span-6 ${
                    mediaFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="fv-caption font-semibold tracking-[0.12em] text-[#FF5911] uppercase">
                      0{index + 1} · {feature.eyebrow}
                    </span>
                    <span className="fv-caption rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface)] px-3 py-0.5 font-medium text-[var(--fv-muted)]">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="fv-heading text-[var(--fv-text)]">{feature.title}</h3>
                  <p className="fv-body text-[var(--fv-muted)]">{feature.summary}</p>

                  <ul className="space-y-3 pt-2">
                    {feature.points.map((point) => (
                      <li
                        key={point}
                        className="fv-body flex items-start gap-3 text-[var(--fv-text)]"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#22C55E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Product visual column */}
                <div
                  className={`relative flex justify-center lg:col-span-6 ${
                    mediaFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5911]/10 blur-[80px]"
                  />

                  <div className="relative z-10 w-full max-w-[336px]">
                    {feature.visualType === "coach-mock" ? (
                      <CoachFeatureMock />
                    ) : feature.visualType === "live-mock" ? (
                      <LiveStudioFeatureMock />
                    ) : feature.visualType === "activity-mock" ? (
                      <ActivityFeatureMock />
                    ) : (
                      <PhoneFrame label={feature.alt}>
                        <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                          <img
                            src={feature.screenshot ?? ""}
                            alt={feature.alt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      </PhoneFrame>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
