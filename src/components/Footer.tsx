import { useRef, useState } from "react";
import { Mail, X } from "lucide-react";
import { SITE_CONFIG } from "../data/fitveyraData";

type LegalDoc = "privacy" | "terms" | null;

export function Footer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [doc, setDoc] = useState<LegalDoc>(null);

  const openLegal = (type: Exclude<LegalDoc, null>) => {
    setDoc(type);
    dialogRef.current?.showModal();
  };

  const closeLegal = () => {
    dialogRef.current?.close();
  };

  return (
    <footer className="overflow-x-clip border-t border-[var(--fv-line)] bg-[var(--fv-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="fv-logo-tile flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl p-1">
                <img
                  src="/assets/brand/fitveyra-icon.png"
                  alt="FitVeyra logo mark"
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="fv-heading text-[var(--fv-text)]">
                Fit<span className="text-[#FF5911]">V</span>eyra
              </span>
            </a>
            <p className="fv-caption max-w-sm font-medium text-[var(--fv-text)]">
              Train Together. Grow Together. Become Stronger.
            </p>
            <p className="fv-caption max-w-sm leading-relaxed text-[var(--fv-muted)]">
              One Android space for personalized workouts, nutrition estimates, camera movement
              guidance, community challenges, and progress analytics.
            </p>
            {SITE_CONFIG.supportEmail && (
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="fv-caption inline-flex items-center gap-2 font-semibold text-[#FF5911] hover:underline"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONFIG.supportEmail}
              </a>
            )}
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="fv-caption font-bold tracking-wider text-[var(--fv-text)] uppercase">
              Navigate
            </p>
            <ul className="space-y-2">
              {[
                { label: "Download Application", href: "#download" },
                { label: "Features", href: "#features" },
                { label: "Interactive Demo", href: "#demo" },
                { label: "Feedback", href: "#feedback" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="fv-caption text-[var(--fv-muted)] transition-colors hover:text-[#FF5911]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="fv-caption font-bold tracking-wider text-[var(--fv-text)] uppercase">
              Legal &amp; Support
            </p>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => openLegal("privacy")}
                  className="fv-caption cursor-pointer text-[var(--fv-muted)] transition-colors hover:text-[#FF5911]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegal("terms")}
                  className="fv-caption cursor-pointer text-[var(--fv-muted)] transition-colors hover:text-[#FF5911]"
                >
                  Terms of Use
                </button>
              </li>
              <li>
                <a
                  href="#feedback"
                  className="fv-caption text-[var(--fv-muted)] transition-colors hover:text-[#FF5911]"
                >
                  Send Support Feedback
                </a>
              </li>
            </ul>
            <p className="fv-caption pt-2 text-[var(--fv-muted)]">
              Android APK v{SITE_CONFIG.appVersion}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[var(--fv-line)] pt-6 sm:flex-row">
          <p className="fv-caption text-[var(--fv-muted)]">
            © {new Date().getFullYear()} FitVeyra. All rights reserved.
          </p>
          <p className="fv-caption text-[var(--fv-muted)]">
            Train Together. Grow Together. Become Stronger.
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLegal();
        }}
        className="fv-dialog m-auto w-[calc(100%-32px)] max-w-lg rounded-[24px] border border-[var(--fv-line)] bg-[var(--fv-surface)] p-6 text-[var(--fv-text)] shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="fv-heading">
            {doc === "privacy" ? "Privacy Policy" : "Terms of Use"}
          </h2>
          <button
            type="button"
            onClick={closeLegal}
            aria-label="Close dialog"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] text-[var(--fv-muted)] hover:text-[var(--fv-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {doc === "privacy" ? (
          <div className="fv-caption space-y-3 leading-relaxed text-[var(--fv-muted)]">
            <p>
              This promotional website does not collect workout records, health metrics, camera
              frames, or Google login credentials.
            </p>
            <p>
              When you submit the Feedback form, only the details you explicitly enter are sent via
              Web3Forms to the configured FitVeyra support inbox for product support and
              improvements. Nothing is published publicly on the website.
            </p>
            <p>
              The interactive preview runs strictly in your browser using sample demonstration
              data. Your light/dark theme choice is stored locally in{" "}
              <code className="rounded bg-[var(--fv-surface-alt)] px-1 py-0.5 text-[var(--fv-text)]">
                localStorage
              </code>
              .
            </p>
          </div>
        ) : (
          <div className="fv-caption space-y-3 leading-relaxed text-[var(--fv-muted)]">
            <p>
              FitVeyra provides general fitness guidance, workout timers, editable food estimates,
              and optional movement cues. It is not medical advice, diagnosis, or treatment.
            </p>
            <p>
              Interactive demos shown on this website are simulated frontend previews and do not
              represent live AI coaching, real sensor tracking, or saved user progress.
            </p>
            <p>
              Always train within a comfortable range and stop immediately if you feel pain,
              dizziness, or discomfort.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={closeLegal}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-[#FF5911] px-6 text-[13px] font-semibold text-white hover:bg-[#E64C09]"
          >
            Close
          </button>
        </div>
      </dialog>
    </footer>
  );
}
