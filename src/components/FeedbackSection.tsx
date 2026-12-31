import { type FormEvent, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  AFFECTED_SCREENS,
  FEEDBACK_CATEGORIES,
  PERFORMANCE_RATINGS,
  SEVERITY_LEVELS,
  SITE_CONFIG,
} from "../data/fitveyraData";
import {
  isWeb3FormsConfigured,
  submitFitVeyraFeedback,
} from "../lib/feedbackService";

type FeedbackFormState = {
  name: string;
  email: string;
  expectReply: boolean;
  category: string;
  screen: string;
  deviceModel: string;
  androidVersion: string;
  appVersion: string;
  rating: string;
  severity: string;
  message: string;
  botcheck: string; // Honeypot field
};

const INITIAL_STATE: FeedbackFormState = {
  name: "",
  email: "",
  expectReply: false,
  category: FEEDBACK_CATEGORIES[0],
  screen: "Home",
  deviceModel: "",
  androidVersion: "",
  appVersion: SITE_CONFIG.appVersion,
  rating: "Good",
  severity: "Moderate",
  message: "",
  botcheck: "",
};

export function FeedbackSection() {
  const reduceMotion = useReducedMotion();
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const web3FormsReady = isWeb3FormsConfigured();
  const [form, setForm] = useState<FeedbackFormState>(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  const updateField = <K extends keyof FeedbackFormState>(
    key: K,
    value: FeedbackFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (validationError) setValidationError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setValidationError("");
    setStatus("idle");
    setStatusMessage("");

    if (!web3FormsReady) {
      setStatus("error");
      setStatusMessage(
        "Feedback delivery is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY in your environment settings.",
      );
      statusRef.current?.focus();
      return;
    }

    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (form.expectReply && !trimmedEmail) {
      setValidationError("Please enter your email address if you requested a reply.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setValidationError("Please describe your feedback in at least 10 characters.");
      return;
    }

    setSubmitting(true);
    const result = await submitFitVeyraFeedback({
      name: form.name,
      email: form.email,
      expectReply: form.expectReply,
      category: form.category,
      screen: form.screen,
      deviceModel: form.deviceModel,
      androidVersion: form.androidVersion,
      appVersion: form.appVersion,
      rating: form.rating,
      severity: form.severity,
      message: form.message,
      botcheck: form.botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      // Preserve entered form data on failure
      setStatus("error");
      setStatusMessage(result.errorMessage ?? "Unable to submit your feedback. Please try again.");
      statusRef.current?.focus();
      return;
    }

    setStatus("success");
    setStatusMessage("Thank you! Your feedback has been submitted successfully.");
    setForm(INITIAL_STATE);
    formRef.current?.reset();
    statusRef.current?.focus();
  };

  return (
    <section id="feedback" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
          className="mb-10 space-y-4 text-center"
        >
          <span className="fv-caption inline-flex items-center rounded-full border border-[#FF5911]/30 bg-[var(--fv-accent-soft)] px-3 py-1 font-semibold tracking-wider text-[#FF5911] uppercase">
            Customer Feedback
          </span>
          <h2 className="fv-heading text-[var(--fv-text)]">Help us make FitVeyra better.</h2>
          <p className="fv-body mx-auto max-w-2xl text-[var(--fv-muted)]">
            Your experience matters. Tell us what works, what feels slow and what we should
            improve.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="fv-surface rounded-[28px] p-6 shadow-[var(--fv-shadow)] sm:p-8 lg:p-10"
        >
          {/* Missing Web3Forms key configuration banner */}
          {!web3FormsReady && (
            <div
              role="note"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-[#FF5911]/40 bg-[#FF5911]/10 p-4 text-[var(--fv-text)]"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5911]" />
              <div className="space-y-1">
                <p className="fv-caption font-bold">Web3Forms access key required</p>
                <p className="fv-caption text-[var(--fv-muted)]">
                  Set{" "}
                  <code className="rounded bg-[var(--fv-surface-alt)] px-1.5 py-0.5 text-[var(--fv-text)]">
                    VITE_WEB3FORMS_ACCESS_KEY
                  </code>{" "}
                  in your environment variables and redeploy to deliver submissions directly to your
                  support inbox.
                </p>
              </div>
            </div>
          )}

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
            ref={formRef}
            onSubmit={handleSubmit}
            aria-labelledby="feedback-form-heading"
            noValidate
            className="space-y-6"
          >
            <h3 id="feedback-form-heading" className="visually-hidden">
              FitVeyra customer feedback form
            </h3>

            {/* Web3Forms Honeypot spam protection */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="fv-botcheck">Leave this field empty</label>
              <input
                id="fv-botcheck"
                name="botcheck"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.botcheck}
                onChange={(e) => updateField("botcheck", e.target.value)}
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

            <label className="flex cursor-pointer items-center gap-3 text-[13px] text-[var(--fv-muted)]">
              <input
                type="checkbox"
                checked={form.expectReply}
                onChange={(e) => updateField("expectReply", e.target.checked)}
                className="h-4 w-4 shrink-0 rounded accent-[#FF5911]"
              />
              <span>I would like a reply from FitVeyra support (requires email).</span>
            </label>

            {/* Category, Application Section, Severity */}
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
                  Application section <span className="text-[#FF5911]">*</span>
                </label>
                <select
                  id="fb-screen"
                  name="screen"
                  required
                  value={form.screen}
                  onChange={(e) => updateField("screen", e.target.value)}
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
                  Issue severity <span className="text-[#FF5911]">*</span>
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

            {/* Performance rating */}
            <fieldset className="space-y-2">
              <legend className="fv-caption font-semibold text-[var(--fv-text)]">
                Performance rating
              </legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {PERFORMANCE_RATINGS.map((rating) => {
                  const active = form.rating === rating;
                  return (
                    <label
                      key={rating}
                      className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 text-[13px] font-semibold transition-all ${
                        active
                          ? "border-[#FF5911] bg-[#FF5911]/15 text-[#FF5911]"
                          : "border-[var(--fv-line)] bg-[var(--fv-bg)] text-[var(--fv-muted)] hover:border-[#FF5911]/40 hover:text-[var(--fv-text)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={active}
                        onChange={(e) => updateField("rating", e.target.value)}
                        className="visually-hidden"
                      />
                      <span>{rating}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Device info */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label
                  htmlFor="fb-device"
                  className="fv-caption block font-semibold text-[var(--fv-text)]"
                >
                  Device model{" "}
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
                  Application version{" "}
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
                  {form.message.length} / 3000
                </span>
              </div>
              <textarea
                id="fb-description"
                name="message"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                placeholder="Describe what happened, the steps to reproduce it, or your suggestion..."
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                className="fv-input resize-y"
              />
              <span className="fv-field-error">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                Please describe your feedback in at least 10 characters.
              </span>
              <p className="fv-caption text-[var(--fv-muted)]">
                Tip: Include which screen you were on and what you tapped—text descriptions are sent
                directly without file attachments.
              </p>
            </div>

            <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <p className="fv-caption inline-flex items-center gap-2 text-[var(--fv-muted)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#22C55E]" />
                Delivered via Web3Forms directly to support
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF5911] px-8 text-[16px] font-semibold text-white shadow-[0_12px_32px_rgba(255,89,17,0.3)] transition-all hover:scale-[1.02] hover:bg-[#E64C09] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Feedback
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
