import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("x-razorpay-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  const expectedSig = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex");

  if (expectedSig !== sig) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(body);

  switch (event.event) {
    case "payment.captured":
      console.log("✅ Razorpay payment captured:", event.payload.payment.entity.id);
      // TODO: Save order to DB, send confirmation email, notify kitchen
      break;
    case "payment.failed":
      console.log("❌ Razorpay payment failed:", event.payload.payment.entity.id);
      break;
    default:
      console.log(`Unhandled Razorpay event: ${event.event}`);
  }

  return NextResponse.json({ status: "ok" });
}
