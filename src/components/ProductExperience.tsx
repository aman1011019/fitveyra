import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Smartphone } from "lucide-react";
import { PRODUCT_SCREENS } from "../data/fitveyraData";
import { PhoneFrame } from "./PhoneFrame";

export function ProductExperience() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = PRODUCT_SCREENS[selectedIdx];

  return (
    <section id="experience" className="relative overflow-x-clip pt-20 pb-16 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-3xl space-y-4"
        >
          <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
            <Smartphone className="h-3.5 w-3.5" />
            Product Experience
          </span>
          <h2 className="fv-heading text-[var(--fv-text)]">
            More than tracking. A complete fitness experience.
          </h2>
          <p className="fv-body text-[var(--fv-muted)]">
            Switch between actual FitVeyra APK screens to preview how daily workouts, AI coaching,
            food logging, community groups, and progress analytics live inside one unified design.
          </p>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Screen selector + details */}
          <div className="min-w-0 space-y-8 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Actual FitVeyra APK screenshots"
              className="flex flex-wrap gap-2"
            >
              {PRODUCT_SCREENS.map((screen, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all ${
                      isSelected
                        ? "bg-[#FF5911] text-white shadow-[0_8px_24px_rgba(255,89,17,0.3)]"
                        : "border border-[var(--fv-line)] bg-[var(--fv-surface)] text-[var(--fv-muted)] hover:border-[#FF5911]/50 hover:text-[var(--fv-text)]"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="space-y-5 border-t border-[var(--fv-line)] pt-6"
              >
                <p className="fv-caption font-bold tracking-[0.14em] text-[#FF5911] uppercase">
                  {active.eyebrow}
                </p>
                <h3 className="fv-heading text-[var(--fv-text)]">{active.title}</h3>
                <p className="fv-body text-[var(--fv-muted)]">{active.caption}</p>
                <ul className="space-y-2.5 pt-1">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="fv-body flex items-center gap-3 text-[var(--fv-text)]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[#22C55E]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Large Phone Mockup switching real screenshots */}
          <div className="relative flex min-w-0 justify-center lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5911]/14 blur-[84px] sm:h-[380px] sm:w-[380px]"
            />

            <PhoneFrame
              label={`FitVeyra real ${active.label} screen preview`}
              className="relative z-10 max-w-[344px]"
            >
              <div className="relative aspect-[9/18.2] w-full overflow-hidden bg-[#1E1E1E]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active.screenshot}
                    src={active.screenshot}
                    alt={active.alt}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
