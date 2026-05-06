import { NextRequest, NextResponse } from "next/server";
import { stripe } from "../../../lib/stripe";
import { recordPurchase } from "../../../lib/supabase";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const sessionId = session.id;
    const email = session.customer_details?.email || "";
    const amountTotal = session.amount_total || 1500;

    try {
      const downloadToken = await recordPurchase(sessionId, email, amountTotal);
      console.log(
        `Purchase recorded: ${sessionId}, token: ${downloadToken}`
      );
    } catch (err) {
      console.error("Failed to record purchase:", err);
      // Don't return error — Stripe will retry if we return non-200
    }
  }

  return NextResponse.json({ received: true });
}
