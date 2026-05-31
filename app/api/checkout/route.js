import { NextResponse } from "next/server";
import { insert } from "@/lib/storage";

export const runtime = "nodejs";

/**
 * POST /api/checkout
 * Body: { item: { id, title, price }, customer: { name, email, phone } }
 *
 * If Razorpay keys are configured, creates a real order.
 * Otherwise returns a demo order so the UI flow still works end-to-end.
 */
export async function POST(req) {
  try {
    const { item, customer } = await req.json();
    if (!item?.price || !item?.title) {
      return NextResponse.json({ error: "Invalid item" }, { status: 400 });
    }

    const amount = Math.round(Number(item.price) * 100); // paise
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    let order;
    if (keyId && keySecret) {
      const { default: Razorpay } = await import("razorpay");
      const rzp = new Razorpay({ key_id: keyId, key_secret: keySecret });
      order = await rzp.orders.create({
        amount,
        currency: "INR",
        receipt: `lt_${Date.now()}`,
        notes: { itemId: String(item.id || ""), itemTitle: item.title },
      });
    } else {
      order = {
        id: `demo_${Date.now()}`,
        amount,
        currency: "INR",
        status: "demo",
      };
    }

    await insert("orders", { item, customer, order });

    return NextResponse.json({
      ok: true,
      keyId: keyId || null,
      order,
      demo: !keyId,
    });
  } catch (e) {
    console.error("[api:checkout] error:", e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
