import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Camera,
  Dumbbell,
  Salad,
  Users,
  Video,
} from "lucide-react";

const PILLARS = [
  {
    Icon: Dumbbell,
    title: "Personalized training",
    desc: "Equipment-free routines shaped around your pace, schedule, and comfort — ready even when you are offline.",
  },
  {
    Icon: Salad,
    title: "Nutrition tracking",
    desc: "Camera food estimates and everyday meal logging where you review and edit every value before saving.",
  },
  {
    Icon: Camera,
    title: "Movement guidance",
    desc: "Schematic form cues paired with optional on-device camera rep tracking that keeps frames private on your phone.",
  },
  {
    Icon: Users,
    title: "Friends & challenges",
    desc: "Invite codes, QR connections, Duo and College groups, and shared daily challenges without sharing private health stats.",
  },
  {
    Icon: Video,
    title: "Live workout sessions",
    desc: "Train together remotely in LiveKit-powered FitVeyra Workout Studio rooms with direct friend invitations.",
  },
  {
    Icon: Activity,
    title: "Activity & progress analytics",
    desc: "Steps, active minutes, streaks, and Mon–Sun consistency calendars computed directly from your real logs.",
  },
];

export function WhyDifferent() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="fv-surface relative overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF5911]/12 blur-[80px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-12">
            {/* Editorial narrative */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="space-y-6 lg:col-span-5"
            >
              <span className="fv-caption inline-flex items-center rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
                One Connected Space
              </span>
              <h2 className="fv-display text-[var(--fv-text)]">
                Not just another fitness tracker.
              </h2>
              <p className="fv-body text-[var(--fv-muted)]">
                Most apps isolate one piece of your routine — a timer here, a calorie sheet there,
                and a chat group somewhere else. FitVeyra brings training, nutrition, movement
                guidance, social accountability, live rooms, and honest progress into one calm
                Android rhythm.
              </p>

              {/* Connected loop visual */}
              <div className="rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-bg)] p-4">
                <p className="fv-caption mb-2 font-semibold text-[#FF5911]">
                  How your day connects
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[var(--fv-text)]">
                  <span>Plan</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Move</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Fuel</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Train Live</span>
                  <span aria-hidden="true" className="text-[#FF5911]">→</span>
                  <span>Track Progress</span>
                </div>
              </div>
            </motion.div>

            {/* Six connected pillars */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="flex flex-col gap-2 border-t border-[var(--fv-line)] pt-4"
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
