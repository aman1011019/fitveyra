import { useState } from "react";
import { Pause, Play } from "lucide-react";

const PHRASE = "TRAIN • MOVE • EAT WELL • CONNECT • IMPROVE";

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-label="FitVeyra pillars"
      className="fv-marquee-group relative overflow-hidden border-y border-[var(--fv-line)] bg-[var(--fv-surface)]/70 py-4"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="fv-marquee-track" data-paused={paused ? "true" : "false"}>
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                aria-hidden={idx > 0 ? "true" : undefined}
                className="fv-caption mr-10 shrink-0 font-bold tracking-[0.22em] text-[var(--fv-muted)] uppercase"
              >
                {PHRASE.split("•").map((part, pIdx, arr) => (
                  <span key={`${idx}-${pIdx}`}>
                    <span className={pIdx % 2 === 1 ? "text-[#FF5911]" : ""}>{part.trim()}</span>
                    {pIdx < arr.length - 1 && (
                      <span className="mx-4 text-[#FF5911]/70">•</span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play moving text strip" : "Pause moving text strip"}
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] text-[var(--fv-muted)] transition-colors hover:border-[#FF5911]/50 hover:text-[var(--fv-text)]"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
