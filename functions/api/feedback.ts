interface Env {
  RESEND_API_KEY?: string;
  FITVEYRA_SUPPORT_EMAIL?: string;
  FITVEYRA_FROM_EMAIL?: string;
}

interface ScreenshotInput {
  filename?: unknown;
  contentType?: unknown;
  content?: unknown;
}

interface FeedbackPayload {
  name?: unknown;
  email?: unknown;
  expectReply?: unknown;
  category?: unknown;
  performanceRating?: unknown;
  deviceModel?: unknown;
  androidVersion?: unknown;
  appVersion?: unknown;
  screenAffected?: unknown;
  severity?: unknown;
  description?: unknown;
  privacyConsent?: unknown;
  website?: unknown; // Honeypot field
  screenshot?: ScreenshotInput;
}

const ALLOWED_CATEGORIES = new Set([
  "Application lag",
  "App crash",
  "Google sign-in",
  "Email sign-in",
  "Password reset",
  "Camera tracking",
  "Video call",
  "Workout tracking",
  "Nutrition scanner",
  "Water intake",
  "Community",
  "Notifications",
  "UI and design",
  "Feature request",
  "Other",
]);

const ALLOWED_RATINGS = new Set(["Excellent", "Good", "Average", "Slow", "Very slow"]);

const ALLOWED_SCREENS = new Set([
  "Home",
  "Workout",
  "Coach",
  "Scan",
  "Community",
  "Profile",
  "Other",
]);

const ALLOWED_SEVERITIES = new Set(["Minor", "Moderate", "Major", "Critical"]);

const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

// Basic per-isolate rate limiter (best-effort; pair with Cloudflare WAF rate limit rule in production)
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  // Opportunistic cleanup so the map stays bounded
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const existing = rateBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidBase64(str: string): boolean {
  return /^[A-Za-z0-9+/=\s]+$/.test(str);
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function buildEmailHtml(fields: {
  category: string;
  severity: string;
  name: string;
  email: string;
  expectReply: boolean;
  performanceRating: string;
  deviceModel: string;
  androidVersion: string;
  appVersion: string;
  screenAffected: string;
  description: string;
  timestamp: string;
  hasAttachment: boolean;
}): string {
  const row = (label: string, val: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #333333;color:#A5A5A5;font-size:12px;font-weight:600;width:165px;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #333333;color:#F6F6F6;font-size:14px;vertical-align:top;">${val}</td>
    </tr>
  `;

  const severityColor =
    fields.severity === "Critical"
      ? "#EF4444"
      : fields.severity === "Major"
        ? "#FF5911"
        : fields.severity === "Moderate"
          ? "#F59E0B"
          : "#22C55E";

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#141414;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#F6F6F6;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#1E1E1E;border:1px solid #333333;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px;background-color:#262626;border-bottom:2px solid #FF5911;">
          <div style="font-size:12px;font-weight:700;letter-spacing:0.12em;color:#FF5911;text-transform:uppercase;">FitVeyra Customer Feedback</div>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;color:#F6F6F6;">${escapeHtml(fields.category)}</h1>
          <div style="margin-top:10px;">
            <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:${severityColor}22;border:1px solid ${severityColor};color:${severityColor};font-size:11px;font-weight:700;text-transform:uppercase;">
              ${escapeHtml(fields.severity)}
            </span>
            ${fields.expectReply ? '<span style="display:inline-block;margin-left:8px;padding:4px 10px;border-radius:999px;background-color:#FF591122;border:1px solid #FF5911;color:#FF5911;font-size:11px;font-weight:700;">Reply Requested</span>' : ""}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px 8px;">
          <div style="font-size:12px;font-weight:700;color:#A5A5A5;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px;">Description</div>
          <div style="background-color:#262626;border:1px solid #333333;border-radius:12px;padding:16px;font-size:14px;line-height:1.6;color:#F6F6F6;white-space:pre-wrap;">${escapeHtml(fields.description)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#262626;border:1px solid #333333;border-radius:12px;border-collapse:collapse;">
            ${row("Feedback category", escapeHtml(fields.category))}
            ${row("Severity", escapeHtml(fields.severity))}
            ${row("Affected screen", escapeHtml(fields.screenAffected))}
            ${row("Performance rating", escapeHtml(fields.performanceRating))}
            ${row("User name", escapeHtml(fields.name || "Not provided"))}
            ${row("User email", fields.email ? `<a href="mailto:${escapeHtml(fields.email)}" style="color:#FF5911;text-decoration:none;">${escapeHtml(fields.email)}</a>` : "Not provided")}
            ${row("Device model", escapeHtml(fields.deviceModel || "Not provided"))}
            ${row("Android version", escapeHtml(fields.androidVersion || "Not provided"))}
            ${row("App version", escapeHtml(fields.appVersion || "Not provided"))}
            ${row("Screenshot attached", fields.hasAttachment ? "Yes (see attachment)" : "No")}
            ${row("Submitted at (UTC)", escapeHtml(fields.timestamp))}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;background-color:#181818;color:#A5A5A5;font-size:12px;border-top:1px solid #333333;">
          Sent directly from the FitVeyra website feedback form via Resend.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText(fields: {
  category: string;
  severity: string;
  name: string;
  email: string;
  expectReply: boolean;
  performanceRating: string;
  deviceModel: string;
  androidVersion: string;
  appVersion: string;
  screenAffected: string;
  description: string;
  timestamp: string;
  hasAttachment: boolean;
}): string {
  return [
    `[FitVeyra Feedback] ${fields.category} — ${fields.severity}`,
    "",
    `Feedback category: ${fields.category}`,
    `Severity: ${fields.severity}`,
    `Affected screen: ${fields.screenAffected}`,
    `Performance rating: ${fields.performanceRating}`,
    `Reply requested: ${fields.expectReply ? "Yes" : "No"}`,
    `User name: ${fields.name || "Not provided"}`,
    `User email: ${fields.email || "Not provided"}`,
    `Device model: ${fields.deviceModel || "Not provided"}`,
    `Android version: ${fields.androidVersion || "Not provided"}`,
    `App version: ${fields.appVersion || "Not provided"}`,
    `Screenshot attached: ${fields.hasAttachment ? "Yes" : "No"}`,
    `Submission timestamp (UTC): ${fields.timestamp}`,
    "",
    "Description:",
    fields.description,
  ].join("\n");
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Enforce JSON content-type
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ ok: false, error: "Content-Type must be application/json." }, 415);
  }

  // Reject oversized bodies (~6.2 MB max to accommodate a 4 MB base64-encoded image)
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const length = Number(contentLengthHeader);
    if (Number.isFinite(length) && length > 6_500_000) {
      return jsonResponse({ ok: false, error: "Payload is too large." }, 413);
    }
  }

  // Rate limit by client IP
  const clientIp =
    request.headers.get("CF-Connecting-IP") ??
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ??
    "unknown";

  if (!checkRateLimit(clientIp)) {
    return jsonResponse(
      { ok: false, error: "Too many feedback submissions. Please try again later." },
      429,
    );
  }

  let body: FeedbackPayload;
  try {
    body = (await request.json()) as FeedbackPayload;
  } catch {
    return jsonResponse({ ok: false, error: "Malformed JSON payload." }, 400);
  }

  if (!body || typeof body !== "object") {
    return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
  }

  // Honeypot spam trap — silently reject bots claiming success
  const honeypot = cleanText(body.website, 200);
  if (honeypot.length > 0) {
    return jsonResponse({ ok: false, error: "Spam check rejected." }, 400);
  }

  // Extract and validate fields
  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 160);
  const expectReply = body.expectReply === true;
  const category = cleanText(body.category, 60);
  const performanceRating = cleanText(body.performanceRating, 40) || "Good";
  const deviceModel = cleanText(body.deviceModel, 80);
  const androidVersion = cleanText(body.androidVersion, 40);
  const appVersion = cleanText(body.appVersion, 40);
  const screenAffected = cleanText(body.screenAffected, 40);
  const severity = cleanText(body.severity, 30);
  const description = cleanText(body.description, 3000);
  const privacyConsent = body.privacyConsent === true;

  if (!privacyConsent) {
    return jsonResponse({ ok: false, error: "Privacy consent is required." }, 400);
  }

  if (!ALLOWED_CATEGORIES.has(category)) {
    return jsonResponse({ ok: false, error: "Invalid feedback category." }, 400);
  }

  if (!ALLOWED_RATINGS.has(performanceRating)) {
    return jsonResponse({ ok: false, error: "Invalid performance rating." }, 400);
  }

  if (!ALLOWED_SCREENS.has(screenAffected)) {
    return jsonResponse({ ok: false, error: "Invalid affected screen." }, 400);
  }

  if (!ALLOWED_SEVERITIES.has(severity)) {
    return jsonResponse({ ok: false, error: "Invalid severity level." }, 400);
  }

  if (expectReply && !email) {
    return jsonResponse(
      { ok: false, error: "Email is required when requesting a reply." },
      400,
    );
  }

  if (email && !isValidEmail(email)) {
    return jsonResponse({ ok: false, error: "Invalid email address format." }, 400);
  }

  if (description.length < 10 || description.length > 3000) {
    return jsonResponse(
      { ok: false, error: "Description must be between 10 and 3000 characters." },
      400,
    );
  }

  // Validate optional screenshot attachment
  const attachments: { filename: string; content: string; content_type: string }[] = [];
  if (body.screenshot && typeof body.screenshot === "object") {
    const filename = cleanText(body.screenshot.filename, 80).replace(/[^\w.-]/g, "_");
    const attachmentType = cleanText(body.screenshot.contentType, 40);
    const content = typeof body.screenshot.content === "string" ? body.screenshot.content.trim() : "";

    if (!ALLOWED_IMAGE_TYPES.has(attachmentType)) {
      return jsonResponse({ ok: false, error: "Unsupported screenshot file type." }, 400);
    }
    if (!content || content.length > 5_600_000 || !isValidBase64(content)) {
      return jsonResponse({ ok: false, error: "Invalid or oversized screenshot attachment." }, 400);
    }
    attachments.push({
      filename: filename || "screenshot.png",
      content,
      content_type: attachmentType,
    });
  }

  // Verify server-side Resend secrets (fail closed, never mock success)
  const apiKey = env.RESEND_API_KEY?.trim();
  const supportEmail = env.FITVEYRA_SUPPORT_EMAIL?.trim();
  const fromEmail = env.FITVEYRA_FROM_EMAIL?.trim();

  if (!apiKey || !supportEmail || !fromEmail) {
    return jsonResponse(
      {
        ok: false,
        error: "Feedback email service is not configured yet on the server.",
      },
      503,
    );
  }

  if (!isValidEmail(supportEmail)) {
    return jsonResponse({ ok: false, error: "Support email configuration is invalid." }, 503);
  }

  const timestamp = new Date().toISOString();
  const subject = `[FitVeyra Feedback] ${category} — ${severity}`;

  const emailFields = {
    category,
    severity,
    name,
    email,
    expectReply,
    performanceRating,
    deviceModel,
    androidVersion,
    appVersion,
    screenAffected,
    description,
    timestamp,
    hasAttachment: attachments.length > 0,
  };

  const resendBody: Record<string, unknown> = {
    from: fromEmail,
    to: [supportEmail],
    subject,
    html: buildEmailHtml(emailFields),
    text: buildEmailText(emailFields),
  };

  if (email) {
    resendBody.reply_to = email;
  }

  if (attachments.length > 0) {
    resendBody.attachments = attachments;
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendBody),
    });

    const resendData = (await resendResponse.json().catch(() => null)) as
      | { id?: string; message?: string; name?: string }
      | null;

    if (!resendResponse.ok || !resendData?.id) {
      return jsonResponse(
        {
          ok: false,
          error: "Email delivery failed. Please try again shortly.",
        },
        502,
      );
    }

    return jsonResponse({ ok: true, id: resendData.id }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: "Unable to reach the email delivery service. Please try again.",
      },
      502,
    );
  }
};

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: "POST, OPTIONS",
    },
  });
};
