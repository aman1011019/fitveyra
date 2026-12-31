import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pose, STICK_EDGES } from "../data/fitveyraData";

function interpolatePose(frames: Pose[], progress: number, idx: number): [number, number] {
  const clamped = Math.max(0, Math.min(frames.length - 1.0001, progress));
  const i = Math.floor(clamped);
  const t = clamped - i;
  const a = frames[i][idx];
  const b = frames[i + 1][idx];
  return [a[0] * (1 - t) + b[0] * t, a[1] * (1 - t) + b[1] * t];
}

export function StickFigure({
  frames,
  playing,
  wall = false,
  label,
  size = 160,
}: {
  frames: Pose[];
  playing: boolean;
  wall?: boolean;
  label: string;
  size?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
  }, [frames]);

  useEffect(() => {
    if (!playing || reduceMotion || frames.length < 2) return;
    let raf = 0;
    let start: number | null = null;
    const duration = 3600;
    const maxIdx = frames.length - 1;

    const tick = (ts: number) => {
      if (document.hidden) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (start === null) start = ts;
      const cycle = ((ts - start) % duration) / duration;
      // Smooth sine-eased forward pass
      const eased = 0.5 - 0.5 * Math.cos(cycle * Math.PI * 2);
      setProgress(eased * maxIdx);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, reduceMotion, frames]);

  const activeProgress = reduceMotion ? Math.min(1, frames.length - 1) : progress;
  const head = interpolatePose(frames, activeProgress, 0);
  const pathData = STICK_EDGES.map(([a, b]) => {
    const p = interpolatePose(frames, activeProgress, a);
    const q = interpolatePose(frames, activeProgress, b);
    return `M${p[0].toFixed(1)},${p[1].toFixed(1)} L${q[0].toFixed(1)},${q[1].toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Animated demonstration of ${label}`}
      className="mx-auto block select-none"
    >
      {/* Floor line */}
      <line
        x1="20"
        y1="184"
        x2="180"
        y2="184"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {wall && (
        <line
          x1="170"
          y1="26"
          x2="170"
          y2="184"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      )}
      <path
        d={pathData}
        stroke="#FF5911"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx={head[0]} cy={head[1]} r="12" fill="#F6F6F6" />
    </svg>
  );
}

/**
 * Dimensional hero athlete icon inside an orbiting orange progress ring
 * (mirrors apps/mobile/src/components/athlete-avatar.tsx).
 */
export function HeroAthleteOrb({ size = 76 }: { size?: number }) {
  return (
    <div
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(255,89,17,0.28), rgba(255,89,17,0.06) 62%, transparent 75%)",
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className="fv-orbit-spin absolute inset-0"
      >
        <defs>
          <linearGradient id="fv-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5911" stopOpacity="1" />
            <stop offset="55%" stopColor="#FF5911" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F6F6F6" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="url(#fv-ring-grad)"
          strokeWidth="3"
          strokeDasharray="190 92"
          strokeLinecap="round"
        />
        <circle cx="50" cy="5" r="3.2" fill="#FF5911" />
      </svg>
      <svg width={size * 0.64} height={size * 0.64} viewBox="0 0 100 100" className="relative z-10">
        <defs>
          <linearGradient id="fv-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7E42" />
            <stop offset="100%" stopColor="#D94100" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="90" rx="22" ry="4" fill="rgba(0,0,0,0.45)" />
        <circle cx="50" cy="18" r="9.5" fill="#F6F6F6" />
        <path
          d="M50 30 L50 57 M50 38 L28 48 L36 32 M50 38 L72 48 L66 64 M50 57 L35 76 L32 88 M50 57 L66 72 L64 88"
          stroke="url(#fv-body-grad)"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
