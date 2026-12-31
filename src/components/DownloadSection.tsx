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
    desc: "Tap the Download Android App button or scan the QR code from your Android phone.",
  },
  {
    step: "2",
    title: "Allow installation",
    desc: "When Android prompts you, enable Install unknown apps for your browser or file manager.",
  },
  {
    step: "3",
    title: "Open & install",
    desc: "Tap the downloaded FitVeyra APK file and confirm to complete installation.",
  },
  {
    step: "4",
    title: "Start moving",
    desc: "Launch FitVeyra and begin offline workouts immediately, or sign in for cloud sync and live rooms.",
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
    <section id="download" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[32px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 sm:p-10 lg:p-12"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-[480px] rounded-full bg-[#FF5911]/14 blur-[96px]"
          />

          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            {/* Left column: Headline, CTA, Metadata */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="fv-caption inline-flex items-center gap-2 rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
                  <Smartphone className="h-3.5 w-3.5" />
                  Android APK
                </span>
                <span className="fv-caption rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] px-3 py-1 font-semibold tabular-nums text-[var(--fv-text)]">
                  Version {version}
                </span>
                {hasRealApk ? (
                  <span className="fv-caption inline-flex items-center gap-1 rounded-full bg-[#22C55E]/15 px-3 py-1 font-semibold text-[#22C55E]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Available
                  </span>
                ) : (
                  <span className="fv-caption inline-flex items-center gap-1 rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] px-3 py-1 font-semibold text-[var(--fv-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    Coming soon
                  </span>
                )}
              </div>

              <h2 className="fv-display text-[var(--fv-text)]">Your next move starts here.</h2>
              <p className="fv-body max-w-xl text-[var(--fv-muted)]">
                Download the latest FitVeyra Android build directly to your device. No clutter, no
                required equipment — just your daily movement, nutrition, and community in one
                fast app.
              </p>

              {/* CTA button */}
              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
                {hasRealApk ? (
                  <a
                    href={apkUrl}
                    download
                    rel="noopener noreferrer"
                    onClick={handleDownloadClick}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#FF5911] px-8 text-[16px] font-semibold text-white shadow-[0_14px_36px_rgba(255,89,17,0.34)] transition-all hover:bg-[#E64C09] active:scale-[0.98]"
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
                    Coming soon
                  </button>
                )}

                {hasRealApk && (
                  <a
                    href={apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fv-caption inline-flex items-center gap-1.5 font-semibold text-[var(--fv-muted)] transition-colors hover:text-[var(--fv-text)]"
                  >
                    Open direct link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {!hasRealApk && (
                <div className="rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-bg)] p-4">
                  <p className="fv-caption text-[var(--fv-muted)]">
                    Direct APK link is not configured yet for this deployment. Set{" "}
                    <code className="rounded bg-[var(--fv-surface-alt)] px-1.5 py-0.5 text-[var(--fv-text)]">
                      VITE_FITVEYRA_APK_URL
                    </code>{" "}
                    in your Cloudflare Pages environment variables to enable the real download and
                    QR code.
                  </p>
                </div>
              )}

              {/* Install instructions */}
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

            {/* Right column: Real QR Code card */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="fv-glass flex w-full max-w-[304px] flex-col items-center gap-4 rounded-[28px] p-6 text-center shadow-lg">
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
                      <p className="fv-caption font-semibold text-[#1E1E1E]">Coming soon</p>
                      <p className="fv-caption text-[#686868]">
                        QR code activates once the APK URL is configured.
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="fv-body font-bold text-[var(--fv-text)]">
                    {hasRealApk ? "Scan to download" : "APK release pending"}
                  </p>
                  <p className="fv-caption text-[var(--fv-muted)]">
                    {hasRealApk
                      ? `Open your phone camera to download FitVeyra v${version} for Android.`
                      : `FitVeyra v${version} direct download will appear here when published.`}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[var(--fv-line)] bg-[var(--fv-bg)] px-3 py-1.5 text-[12px] text-[var(--fv-muted)]">
                  <ShieldCheck className="h-4 w-4 text-[#22C55E]" />
                  <span>Direct Android package · No redirects</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
