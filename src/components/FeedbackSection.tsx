import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  AFFECTED_SCREENS,
  FEEDBACK_CATEGORIES,
  PERFORMANCE_RATINGS,
  SEVERITY_LEVELS,
  SITE_CONFIG,
} from "../data/fitveyraData";

type FeedbackFormState = {
  name: string;
  email: string;
  expectReply: boolean;
  category: string;
  performanceRating: string;
  deviceModel: string;
  androidVersion: string;
  appVersion: string;
  screenAffected: string;
  severity: string;
  description: string;
  privacyConsent: boolean;
  website: string; // Honeypot field (must stay empty)
};

type ScreenshotPayload = {
  filename: string;
  contentType: string;
  base64: string;
  sizeBytes: number;
};

const MAX_ATTACHMENT_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

const INITIAL_STATE: FeedbackFormState = {
  name: "",
  email: "",
  expectReply: false,
  category: FEEDBACK_CATEGORIES[0],
  performanceRating: "Good",
  deviceModel: "",
  androidVersion: "",
  appVersion: SITE_CONFIG.appVersion,
  screenAffected: "Home",
  severity: "Moderate",
  description: "",
  privacyConsent: false,
  website: "",
};

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

export function FeedbackSection() {
  const reduceMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FeedbackFormState>(INITIAL_STATE);
  const [screenshot, setScreenshot] = useState<ScreenshotPayload | null>(null);
  const [attachmentError, setAttachmentError] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  const updateField = <K extends keyof FeedbackFormState>(key: K, value: FeedbackFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (validationError) setValidationError("");
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setAttachmentError("");
    const file = e.target.files?.[0];
    if (!file) {
      setScreenshot(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setAttachmentError("Please attach a PNG, JPEG, or WebP screenshot.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_ATTACHMENT_BYTES) {
      setAttachmentError("Screenshot must be 4 MB or smaller.");
      e.target.value = "";
      return;
    }

    try {
      const base64 = await readFileAsBase64(file);
      setScreenshot({
        filename: file.name.replace(/[^\w.-]/g, "_").slice(0, 80) || "screenshot.png",
        contentType: file.type,
        base64,
        sizeBytes: file.size,
      });
    } catch {
      setAttachmentError("Unable to read the selected screenshot.");
      e.target.value = "";
    }
  };

  const removeScreenshot = () => {
    setScreenshot(null);
    setAttachmentError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setValidationError("");
    setStatus("idle");
    setStatusMessage("");

    const trimmedEmail = form.email.trim();
    const trimmedDescription = form.description.trim();

    if (form.expectReply && !trimmedEmail) {
      setValidationError("Please enter your email address if you expect a reply.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    if (trimmedDescription.length < 10) {
      setValidationError("Please describe your issue or suggestion in at least 10 characters.");
      return;
    }

    if (!form.privacyConsent) {
      setValidationError("Please agree to the privacy consent checkbox before sending feedback.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: trimmedEmail,
          expectReply: form.expectReply,
          category: form.category,
          performanceRating: form.performanceRating,
          deviceModel: form.deviceModel.trim(),
          androidVersion: form.androidVersion.trim(),
          appVersion: form.appVersion.trim(),
          screenAffected: form.screenAffected,
          severity: form.severity,
          description: trimmedDescription,
          privacyConsent: form.privacyConsent,
          website: form.website,
          screenshot: screenshot
            ? {
                filename: screenshot.filename,
                contentType: screenshot.contentType,
                content: screenshot.base64,
              }
            : undefined,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setStatusMessage("Your feedback could not be sent. Please try again.");
        statusRef.current?.focus();
        return;
      }

      setStatus("success");
      setStatusMessage(
        "Thank you for helping us improve FitVeyra. Your feedback has been sent successfully.",
      );
      setForm(INITIAL_STATE);
      removeScreenshot();
      statusRef.current?.focus();
    } catch {
      // Preserve form data on network/delivery failure
      setStatus("error");
      setStatusMessage("Your feedback could not be sent. Please try again.");
      statusRef.current?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-10 space-y-4 text-center"
        >
          <span className="fv-caption inline-flex items-center rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
            Direct Support Inbox
          </span>
          <h2 className="fv-display text-[var(--fv-text)]">Your feedback makes us better.</h2>
          <p className="fv-body mx-auto max-w-2xl text-[var(--fv-muted)]">
            Found something slow? Something broken? Or something we should improve? Tell us.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="fv-surface rounded-[28px] p-6 shadow-[var(--fv-shadow)] sm:p-8 lg:p-10"
        >
          {/* Submission status banner */}
          {(status === "success" || status === "error") && (
            <div
              ref={statusRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
              className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 outline-none ${
                status === "success"
                  ? "border-[#22C55E]/40 bg-[#22C55E]/10 text-[var(--fv-success-text)]"
                  : "border-[#EF4444]/40 bg-[#EF4444]/10 text-[var(--fv-error-text)]"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
              )}
              <p className="fv-body font-medium">{statusMessage}</p>
            </div>
          )}

          {validationError && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-[#EF4444]/40 bg-[#EF4444]/10 p-4 text-[var(--fv-error-text)]"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
              <p className="fv-caption font-medium">{validationError}</p>
            </div>
          )}

          <form
            action="/api/feedback"
            method="POST"
            onSubmit={handleSubmit}
            aria-labelledby="feedback-form-heading"
            noValidate
            className="space-y-6"
          >
            <h3 id="feedback-form-heading" className="visually-hidden">
              FitVeyra customer feedback form
            </h3>

            {/* Honeypot anti-spam field */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="fv-website">Leave this field empty</label>
              <input
                id="fv-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>

            {/* Name & Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="fb-name"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Name <span className="font-normal text-[var(--fv-muted)]">(optional)</span>
                </label>
                <input
                  id="fb-name"
                  name="name"
                  type="text"
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="fv-input"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="fb-email"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Email{" "}
                  <span className="font-normal text-[var(--fv-muted)]">
                    {form.expectReply ? "(required for reply)" : "(optional)"}
                  </span>
                </label>
                <input
                  id="fb-email"
                  name="email"
                  type="email"
                  required={form.expectReply}
                  maxLength={160}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="fv-input"
                />
                <span className="fv-field-error">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  Enter a valid email address in the format you@example.com.
                </span>
              </div>
            </div>

            {/* Expect reply checkbox */}
            <label className="flex cursor-pointer items-center gap-3 text-[12px] text-[var(--fv-muted)]">
              <input
                type="checkbox"
                checked={form.expectReply}
                onChange={(e) => updateField("expectReply", e.target.checked)}
                className="h-4 w-4 shrink-0 rounded accent-[#FF5911]"
              />
              <span>I would like a reply from the FitVeyra team (requires email address).</span>
            </label>

            {/* Category, Screen, Severity */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label
                  htmlFor="fb-category"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Feedback category <span className="text-[#FF5911]">*</span>
                </label>
                <select
                  id="fb-category"
                  name="category"
                  required
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="fv-input cursor-pointer"
                >
                  {FEEDBACK_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="fb-screen"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Screen affected <span className="text-[#FF5911]">*</span>
                </label>
                <select
                  id="fb-screen"
                  name="screenAffected"
                  required
                  value={form.screenAffected}
                  onChange={(e) => updateField("screenAffected", e.target.value)}
                  className="fv-input cursor-pointer"
                >
                  {AFFECTED_SCREENS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="fb-severity"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Severity <span className="text-[#FF5911]">*</span>
                </label>
                <select
                  id="fb-severity"
                  name="severity"
                  required
                  value={form.severity}
                  onChange={(e) => updateField("severity", e.target.value)}
                  className="fv-input cursor-pointer"
                >
                  {SEVERITY_LEVELS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Performance rating radio pills (5 options — visible radios per accessible UX) */}
            <fieldset className="space-y-2">
              <legend className="fv-caption font-semibold text-[var(--fv-text)]">
                Performance rating
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {PERFORMANCE_RATINGS.map((rating) => {
                  const active = form.performanceRating === rating;
                  return (
                    <label
                      key={rating}
                      className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 text-[12px] font-semibold transition-all ${
                        active
                          ? "border-[#FF5911] bg-[#FF5911]/15 text-[#FF5911]"
                          : "border-[var(--fv-line)] bg-[var(--fv-bg)] text-[var(--fv-muted)] hover:border-[#FF5911]/40 hover:text-[var(--fv-text)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="performanceRating"
                        value={rating}
                        checked={active}
                        onChange={(e) => updateField("performanceRating", e.target.value)}
                        className="visually-hidden"
                      />
                      <span>{rating}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Device info (optional) */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label
                  htmlFor="fb-device"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Android device model{" "}
                  <span className="font-normal text-[var(--fv-muted)]">(optional)</span>
                </label>
                <input
                  id="fb-device"
                  name="deviceModel"
                  type="text"
                  maxLength={80}
                  placeholder="e.g. Pixel 8, Galaxy S24"
                  value={form.deviceModel}
                  onChange={(e) => updateField("deviceModel", e.target.value)}
                  className="fv-input"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="fb-android"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Android version{" "}
                  <span className="font-normal text-[var(--fv-muted)]">(optional)</span>
                </label>
                <input
                  id="fb-android"
                  name="androidVersion"
                  type="text"
                  maxLength={40}
                  placeholder="e.g. Android 14"
                  value={form.androidVersion}
                  onChange={(e) => updateField("androidVersion", e.target.value)}
                  className="fv-input"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="fb-app-version"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  App version{" "}
                  <span className="font-normal text-[var(--fv-muted)]">(optional)</span>
                </label>
                <input
                  id="fb-app-version"
                  name="appVersion"
                  type="text"
                  maxLength={40}
                  placeholder="e.g. 1.0.0"
                  value={form.appVersion}
                  onChange={(e) => updateField("appVersion", e.target.value)}
                  className="fv-input"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fb-description"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Description <span className="text-[#FF5911]">*</span>
                </label>
                <span className="fv-caption tabular-nums text-[var(--fv-muted)]">
                  {form.description.length} / 3000
                </span>
              </div>
              <textarea
                id="fb-description"
                name="description"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                placeholder="Describe the issue or suggestion..."
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                className="fv-input resize-y"
              />
              <span className="fv-field-error">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                Please enter at least 10 characters so we can act on your feedback.
              </span>
            </div>

            {/* Optional screenshot upload */}
            <div className="space-y-2">
              <label
                htmlFor="fb-screenshot"
                className="fv-caption block font-semibold text-[var(--fv-text)]"
              >
                Screenshot attachment{" "}
                <span className="font-normal text-[var(--fv-muted)]">
                  (optional · PNG, JPEG, or WebP, max 4 MB)
                </span>
              </label>

              {screenshot ? (
                <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--fv-line)] bg-[var(--fv-bg)] px-4 py-3">
                  <div className="min-w-0">
                    <p className="fv-caption truncate font-semibold text-[var(--fv-text)]">
                      {screenshot.filename}
                    </p>
                    <p className="fv-caption text-[var(--fv-muted)]">
                      {Math.round(screenshot.sizeBytes / 1024)} KB attached
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removeScreenshot}
                    aria-label="Remove screenshot attachment"
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--fv-line)] text-[var(--fv-muted)] transition-colors hover:border-[#EF4444] hover:text-[#EF4444]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="fb-screenshot"
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[var(--fv-line)] bg-[var(--fv-bg)] px-4 py-3 text-[12px] font-medium text-[var(--fv-muted)] transition-colors hover:border-[#FF5911]/60 hover:text-[var(--fv-text)]"
                >
                  <ImagePlus className="h-4 w-4 shrink-0 text-[#FF5911]" />
                  <span>Choose a screenshot to include with your email report</span>
                </label>
              )}

              <input
                ref={fileInputRef}
                id="fb-screenshot"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileChange}
                className="visually-hidden"
              />

              {attachmentError && (
                <p className="fv-caption flex items-center gap-1.5 text-[var(--fv-error-text)]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {attachmentError}
                </p>
              )}
            </div>

            {/* Privacy consent */}
            <div className="rounded-2xl border border-[var(--fv-line)] bg-[var(--fv-bg)] p-4">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id="fb-consent"
                  name="privacyConsent"
                  type="checkbox"
                  required
                  checked={form.privacyConsent}
                  onChange={(e) => updateField("privacyConsent", e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#FF5911]"
                />
                <span className="fv-caption text-[var(--fv-muted)]">
                  I consent to sending this feedback report (and optional screenshot/email) directly
                  to the FitVeyra support inbox for troubleshooting and product improvement.{" "}
                  <span className="text-[#FF5911]">*</span>
                </span>
              </label>
            </div>

            {/* Submit row */}
            <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <p className="fv-caption inline-flex items-center gap-2 text-[var(--fv-muted)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#22C55E]" />
                Delivered securely server-side via Resend Email API
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF5911] px-8 text-[16px] font-semibold text-white shadow-[0_12px_32px_rgba(255,89,17,0.3)] transition-all hover:bg-[#E64C09] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Feedback
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
