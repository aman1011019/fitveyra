import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Camera,
  CheckCircle2,
  Dumbbell,
  Salad,
  Users,
} from "lucide-react";

const PILLARS = [
  {
    Icon: Dumbbell,
    title: "Train with personalized guidance",
    desc: "Equipment-free bodyweight sessions tailored to your pace, comfort, and schedule—available offline anytime.",
  },
  {
    Icon: Salad,
    title: "Understand your nutrition",
    desc: "Scan meals or log familiar dishes with transparent macro estimates you always review and control.",
  },
  {
    Icon: Camera,
    title: "Improve movement",
    desc: "Follow clear schematic posture cues paired with optional on-device camera rep awareness that stays private.",
  },
  {
    Icon: Users,
    title: "Challenge your friends",
    desc: "Connect with invite codes or QR scans, join Duo or College groups, and keep accountability simple.",
  },
  {
    Icon: Activity,
    title: "Track everyday activity",
    desc: "Bring daily steps, walks, hydration, and active workout minutes together without jumping between apps.",
  },
  {
    Icon: CheckCircle2,
    title: "Build consistent habits",
    desc: "Measure real streaks and weekly consistency strictly from the sessions and meals you actually log.",
  },
];

export function WhyDifferent() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FF5911]/12 blur-[90px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="min-w-0 space-y-6 lg:col-span-5"
            >
              <span className="fv-caption inline-flex items-center rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
                Why FitVeyra
              </span>
              <h2 className="fv-heading text-[var(--fv-text)]">
                Your fitness world, connected.
              </h2>
              <p className="fv-body text-[var(--fv-muted)]">
                Instead of scattering workouts, meal logs, movement feedback, and friend challenges
                across disconnected tools, FitVeyra weaves your daily habits into one calm Android
                companion.
              </p>

              <div className="rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-bg)] p-4">
                <p className="fv-caption mb-2 font-semibold text-[#FF5911]">Daily rhythm</p>
                <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--fv-text)]">
                  <span>Guide</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Move</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Nourish</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Connect</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Repeat</span>
                </div>
              </div>
            </motion.div>

            <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:col-span-7">
              {PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="flex flex-col gap-2.5 border-t border-[var(--fv-line)] pt-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--fv-accent-soft)] text-[#FF5911]">
                    <pillar.Icon className="h-5 w-5" />
                  </span>
                  <h3 className="fv-body font-bold text-[var(--fv-text)]">{pillar.title}</h3>
                  <p className="fv-caption leading-relaxed text-[var(--fv-muted)]">
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
