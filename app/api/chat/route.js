import { NextResponse } from "next/server";
import { LEKBOT_SYSTEM_PROMPT } from "@/lib/lekbot/system-prompt";
import { ruleReply } from "@/lib/lekbot/fallback";

export const runtime = "nodejs";

const VALID_TARGETS = new Set([
  "education", "internship", "development", "research", "design",
  "career", "marketplace", "portfolio", "contact", "ecosystem",
]);

function safeShape(obj) {
  const reply = String(obj?.reply || "").slice(0, 1000);
  const actions = Array.isArray(obj?.actions)
    ? obj.actions
        .filter((a) => a && a.type === "scroll" && VALID_TARGETS.has(a.target))
        .slice(0, 4)
        .map((a) => ({ type: "scroll", target: a.target, label: String(a.label || "Show me").slice(0, 40) }))
    : [];
  const followups = Array.isArray(obj?.followups)
    ? obj.followups.slice(0, 4).map((s) => String(s).slice(0, 80))
    : [];
  return { reply, actions, followups };
}

export async function POST(req) {
  try {
    const { messages = [] } = await req.json();
    const last = messages[messages.length - 1]?.content || "";

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ ...ruleReply(last), source: "rules" });
    }

    // Lazy import so the server boots fine without the dep
    const { default: OpenAI } = await import("openai");
    const client = new OpenAI({ apiKey });
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    const completion = await client.chat.completions.create({
      model,
      temperature: 0.6,
      max_tokens: 400,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: LEKBOT_SYSTEM_PROMPT },
        ...messages
          .slice(-10)
          .map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.content })),
      ],
    });

    const raw = completion.choices?.[0]?.message?.content || "{}";
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = { reply: raw };
    }
    return NextResponse.json({ ...safeShape(parsed), source: "openai" });
  } catch (e) {
    console.error("[api:chat] error:", e);
    const last = (await safeBody(req)) || "";
    return NextResponse.json({ ...ruleReply(last), source: "rules-fallback" });
  }
}

async function safeBody(req) {
  try {
    const b = await req.clone().json();
    return b?.messages?.[b.messages.length - 1]?.content || "";
  } catch {
    return "";
  }
}
