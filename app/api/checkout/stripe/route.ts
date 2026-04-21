import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { toCents } from "@/lib/utils";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-04-10",
});

export async function POST(req: NextRequest) {
  try {
    const { amount, customerInfo, items } = await req.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    const amountInCents = toCents(amount);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: "usd",
      metadata: {
        customerName: customerInfo?.name || "",
        customerEmail: customerInfo?.email || "",
        itemCount: String(items?.length || 0),
        originalAmountINR: String(amount),
      },
      receipt_email: customerInfo?.email || undefined,
      description: `FoodMunch order — ${items?.length || 0} item(s)`,
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      amount: amountInCents,
    });
  } catch (error) {
    console.error("Stripe payment intent error:", error);
    return NextResponse.json(
      { error: "Failed to create payment intent" },
      { status: 500 }
    );
  }
}
