import { NextResponse } from "next/server";
import { insert, list } from "@/lib/storage";
import { sendConfirmationEmail, applicationEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { kind = "Application", data = {}, source = "web" } = body || {};

    if (!data.email && !data.name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const record = await insert("applications", { kind, data, source });

    // fire-and-forget email
    const summary = Object.entries(data)
      .filter(([k]) => k !== "file")
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    const email = applicationEmail({ name: data.name, kind, summary });

    if (data.email) {
      sendConfirmationEmail({ to: data.email, ...email }).catch(() => {});
    }

    return NextResponse.json({ ok: true, id: record.id });
  } catch (e) {
    console.error("[api:applications] error:", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  // Light admin endpoint — list latest 20 applications.
  // In production gate this behind auth.
  const items = await list("applications", 20);
  return NextResponse.json({ items });
}
