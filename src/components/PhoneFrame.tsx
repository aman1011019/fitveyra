import type { ReactNode } from "react";

export function PhoneFrame({
  children,
  className = "",
  label = "FitVeyra Android phone preview",
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      className={`fv-phone-shell relative mx-auto w-full max-w-[336px] rounded-[44px] p-[10px] ${className}`}
    >
      {/* Subtle hardware side keys */}
      <span
        aria-hidden="true"
        className="absolute -right-[2px] top-[104px] h-[56px] w-[3px] rounded-r-full bg-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-[96px] h-[36px] w-[3px] rounded-l-full bg-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2px] top-[144px] h-[52px] w-[3px] rounded-l-full bg-white/15"
      />

      {/* Screen bezel */}
      <div className="relative overflow-hidden rounded-[34px] bg-[#161616] text-[#F6F6F6]">
        {/* Android Status bar + camera punch hole */}
        <div className="relative flex h-[28px] items-center justify-between bg-[#1B1B1B] px-6 text-[11px] font-semibold tracking-tight text-white/80">
          <span className="tabular-nums">9:41</span>
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10"
          />
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <svg width="13" height="10" viewBox="0 0 13 10" fill="currentColor">
              <path d="M6.5 2C8.6 2 10.5 2.8 11.9 4.1L13 2.9C11.3 1.3 9 0.3 6.5 0.3S1.7 1.3 0 2.9L1.1 4.1C2.5 2.8 4.4 2 6.5 2ZM6.5 5.4C7.7 5.4 8.8 5.9 9.6 6.6L10.7 5.4C9.6 4.4 8.1 3.7 6.5 3.7S3.4 4.4 2.3 5.4L3.4 6.6C4.2 5.9 5.3 5.4 6.5 5.4ZM6.5 7.4L4.7 9.4L6.5 10L8.3 9.4L6.5 7.4Z" />
            </svg>
            <div className="h-[9px] w-[15px] rounded-[2px] border border-white/60 p-[1px]">
              <div className="h-full w-[82%] rounded-[1px] bg-white/90" />
            </div>
          </div>
        </div>

        {/* Viewport content */}
        {children}

        {/* Gesture pill */}
        <div className="flex h-[18px] items-center justify-center bg-[#181818]" aria-hidden="true">
          <span className="h-[4px] w-[96px] rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}
