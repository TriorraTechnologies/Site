import { NextRequest, NextResponse } from "next/server";
import { contactInquirySchema } from "@/lib/validation/contact";
import { saveContactInquiry } from "@/lib/db/postgres";
import { getBackendBaseUrl } from "@/lib/api/backend";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, RateLimitEntry>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const current = rateLimitStore.get(ip);

  if (!current || current.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return true;
  }

  current.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    if (isRateLimited(ipAddress)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many inquiries sent from this network. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = contactInquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot triggered: silently accept without persisting
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Thank you. Your inquiry has been received.",
        },
        { status: 201 }
      );
    }

    // Primary persistence path: forward to FastAPI REST backend when available
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3000);
      const fastApiRes = await fetch(`${getBackendBaseUrl()}/api/v1/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Forwarded-For": ipAddress,
          "User-Agent": userAgent,
        },
        body: JSON.stringify({
          full_name: parsed.data.fullName,
          email: parsed.data.email,
          company_name: parsed.data.companyName,
          service_required: parsed.data.serviceRequired,
          project_budget: parsed.data.projectBudget,
          message: parsed.data.message,
          website: parsed.data.website,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (fastApiRes.ok) {
        const fastApiData = await fastApiRes.json();
        return NextResponse.json(
          {
            ok: true,
            inquiryId: fastApiData.inquiryId,
            message:
              fastApiData.message ||
              "Thank you for reaching out to TRIORRA TECHNOLOGIES. Your inquiry has been securely recorded.",
          },
          { status: 201 }
        );
      }

      if (fastApiRes.status === 422 || fastApiRes.status === 429 || fastApiRes.status === 400) {
        const errPayload = await fastApiRes.json().catch(() => ({}));
        return NextResponse.json(
          {
            ok: false,
            message:
              errPayload.detail ||
              "Please review your inquiry fields and try again.",
          },
          { status: fastApiRes.status }
        );
      }
    } catch {
      // FastAPI not reachable; fall back cleanly to Next.js pg / local JSONL persistence
    }

    const persisted = await saveContactInquiry(parsed.data, {
      ipAddress,
      userAgent,
    });

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryId: persisted.id,
          fullName: parsed.data.fullName,
          email: parsed.data.email,
          companyName: parsed.data.companyName,
          serviceRequired: parsed.data.serviceRequired,
          projectBudget: parsed.data.projectBudget,
          message: parsed.data.message,
          receivedAt: new Date().toISOString(),
        }),
      }).catch((err) => {
        console.error("Contact webhook notification failed:", err);
      });
    }

    return NextResponse.json(
      {
        ok: true,
        inquiryId: persisted.id,
        message:
          "Thank you for reaching out to TRIORRA TECHNOLOGIES. Your inquiry has been securely recorded.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact inquiry submission error:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We encountered an internal error while saving your message. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
