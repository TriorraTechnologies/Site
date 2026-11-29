import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "node:fs";
import path from "node:path";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid work email address.").max(254),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = newsletterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message:
            parsed.error.issues[0]?.message ||
            "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const dataDir = path.join(process.cwd(), "data");
    await fs.mkdir(dataDir, { recursive: true });
    const entry = {
      email: parsed.data.email.toLowerCase(),
      subscribedAt: new Date().toISOString(),
    };
    await fs.appendFile(
      path.join(dataDir, "newsletter-subscribers.jsonl"),
      `${JSON.stringify(entry)}\n`,
      "utf8"
    );

    return NextResponse.json(
      {
        ok: true,
        message: "Subscribed. You will receive TRIORRA engineering updates.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
