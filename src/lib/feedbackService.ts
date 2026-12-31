export interface FeedbackSubmission {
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
  botcheck: string;
}

export interface FeedbackResult {
  ok: boolean;
  reason: "ok" | "not_configured" | "validation_error" | "delivery_failed";
  errorMessage?: string;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export function isWeb3FormsConfigured(): boolean {
  return Boolean((import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "").trim());
}

export async function submitFitVeyraFeedback(
  input: FeedbackSubmission,
): Promise<FeedbackResult> {
  const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? "").trim();

  if (!accessKey) {
    return {
      ok: false,
      reason: "not_configured",
      errorMessage:
        "Feedback delivery is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY to enable Web3Forms email submission.",
    };
  }

  // Honeypot check — block automated spam before network call
  if (input.botcheck.trim().length > 0) {
    return {
      ok: false,
      reason: "validation_error",
      errorMessage: "Unable to submit your feedback. Please try again.",
    };
  }

  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (input.expectReply && !trimmedEmail) {
    return {
      ok: false,
      reason: "validation_error",
      errorMessage: "Please enter your email address if you requested a reply.",
    };
  }

  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return {
      ok: false,
      reason: "validation_error",
      errorMessage: "Please enter a valid email address.",
    };
  }

  if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
    return {
      ok: false,
      reason: "validation_error",
      errorMessage: "Please enter a description between 10 and 3000 characters.",
    };
  }

  const timestamp = new Date().toISOString();
  const subject = `[FitVeyra Feedback] ${input.category} — ${input.severity}`;

  const payload: Record<string, string | boolean> = {
    access_key: accessKey,
    subject,
    from_name: input.name.trim() || "FitVeyra Website Visitor",
    botcheck: input.botcheck,
    Name: input.name.trim() || "Not provided",
    Email: trimmedEmail || "Not provided",
    "Reply Requested": input.expectReply ? "Yes" : "No",
    Category: input.category,
    "Application Screen": input.screen,
    "Device Model": input.deviceModel.trim() || "Not provided",
    "Android Version": input.androidVersion.trim() || "Not provided",
    "Application Version": input.appVersion.trim() || "Not provided",
    Rating: input.rating,
    Severity: input.severity,
    "Feedback Message": trimmedMessage,
    "Submission Timestamp (UTC)": timestamp,
  };

  if (trimmedEmail) {
    payload.email = trimmedEmail;
    payload.replyto = trimmedEmail;
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!response.ok || data?.success !== true) {
      return {
        ok: false,
        reason: "delivery_failed",
        errorMessage: "Unable to submit your feedback. Please try again.",
      };
    }

    return { ok: true, reason: "ok" };
  } catch {
    return {
      ok: false,
      reason: "delivery_failed",
      errorMessage: "Unable to submit your feedback. Please try again.",
    };
  }
}
