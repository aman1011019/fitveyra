import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Loader2,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SITE_CONFIG } from "../data/fitveyraData";

const INSTALL_STEPS = [
  {
    step: "1",
    title: "Download the APK",
    desc: "Tap Download Android App or scan the QR code using your Android camera.",
  },
  {
    step: "2",
    title: "Allow unknown apps",
    desc: "If prompted, enable Install unknown apps for your browser or file manager.",
  },
  {
    step: "3",
    title: "Tap to install",
    desc: "Open FitVeyra.apk and confirm installation on your Android device.",
  },
  {
    step: "4",
    title: "Launch & train",
    desc: "Start offline workouts immediately or sign in to sync progress and join friends.",
  },
];

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function DownloadSection() {
  const reduceMotion = useReducedMotion();
  const [downloading, setDownloading] = useState(false);

  const apkUrl = SITE_CONFIG.apkUrl;
  const hasRealApk = apkUrl.length > 0 && isValidHttpUrl(apkUrl);
  const version = SITE_CONFIG.appVersion;

  const handleDownloadClick = () => {
    if (!hasRealApk) return;
    setDownloading(true);
    window.setTimeout(() => setDownloading(false), 1800);
  };

  return (
    <section id="download" className="relative overflow-x-clip pt-20 pb-16 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 sm:p-10 lg:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-[480px] rounded-full bg-[#FF5911]/14 blur-[96px]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            {/* Left column */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="fv-logo-tile flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl p-1">
                  <img
                    src="/assets/brand/fitveyra-icon.png"
                    alt="FitVeyra application icon"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="fv-body font-bold text-[var(--fv-text)]">FitVeyra for Android</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <span className="fv-caption inline-flex items-center gap-1 font-semibold tabular-nums text-[var(--fv-muted)]">
                      <Smartphone className="h-3.5 w-3.5 text-[#FF5911]" />
                      Version {version}
                    </span>
                    {hasRealApk ? (
                      <span className="fv-caption inline-flex items-center gap-1 rounded-full bg-[#22C55E]/15 px-2.5 py-0.5 font-semibold text-[#22C55E]">
                        <CheckCircle2 className="h-3 w-3" />
                        Available
                      </span>
                    ) : (
                      <span className="fv-caption inline-flex items-center gap-1 rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] px-2.5 py-0.5 font-semibold text-[var(--fv-muted)]">
                        <Clock className="h-3 w-3" />
                        Unavailable
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <h2 className="fv-heading text-[var(--fv-text)]">Ready to make your next move?</h2>
              <p className="fv-body max-w-xl text-[var(--fv-muted)]">
                Install the official FitVeyra Android APK directly on your device—no equipment
                required to begin.
              </p>

              <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center">
                {hasRealApk ? (
                  <a
                    href={apkUrl}
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF5911] px-8 text-[16px] font-semibold text-white shadow-[0_14px_36px_rgba(255,89,17,0.34)] transition-all hover:scale-[1.03] hover:bg-[#E64C09] active:scale-[0.98]"
                  >
                    {downloading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Starting download...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        Download Android App
                      </>
                    )}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-surface-alt)] px-8 text-[16px] font-semibold text-[var(--fv-muted)]"
                  >
                    <Clock className="h-4 w-4" />
                    APK temporarily unavailable
                  </button>
                )}

                {hasRealApk && (
                  <a
                    href={apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fv-caption inline-flex items-center gap-1.5 font-semibold text-[var(--fv-muted)] transition-colors hover:text-[var(--fv-text)]"
                  >
                    Open direct APK link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="grid gap-4 border-t border-[var(--fv-line)] pt-6 sm:grid-cols-2">
                {INSTALL_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--fv-accent-soft)] text-[12px] font-bold text-[#FF5911]">
                      {item.step}
                    </span>
                    <div>
                      <p className="fv-caption font-bold text-[var(--fv-text)]">{item.title}</p>
                      <p className="fv-caption text-[var(--fv-muted)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: QR Code */}
            <div className="flex min-w-0 flex-col items-center lg:col-span-5">
              <div className="fv-glass flex w-full max-w-[308px] flex-col items-center gap-4 rounded-[28px] p-6 text-center shadow-lg">
                <div className="flex h-[208px] w-[208px] items-center justify-center rounded-2xl border border-[var(--fv-line)] bg-white p-4">
                  {hasRealApk ? (
                    <QRCodeSVG
                      value={apkUrl}
                      size={176}
                      bgColor="#FFFFFF"
                      fgColor="#1E1E1E"
                      level="M"
                      title="QR code linking to FitVeyra Android APK download"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-center text-[#686868]">
                      <QrCode className="h-12 w-12 text-[#FF5911]/70" />
                      <p className="fv-caption font-semibold text-[#1E1E1E]">Unavailable</p>
                      <p className="fv-caption text-[#686868]">
                        QR code appears once an APK URL is configured.
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="fv-body font-bold text-[var(--fv-text)]">
                    {hasRealApk ? "Scan on Android" : "Download unavailable"}
                  </p>
                  <p className="fv-caption text-[var(--fv-muted)]">
                    {hasRealApk
                      ? `Point your phone camera here to download FitVeyra v${version}.`
                      : "Check back shortly for the direct APK package."}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] px-3 py-1.5 text-[12px] text-[var(--fv-muted)]">
                  <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                  <span>Direct GitHub apk branch release</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
