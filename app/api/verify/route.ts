import { NextRequest, NextResponse } from "next/server";
import { stripe } from "../../../lib/stripe";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return NextResponse.json({ success: false, error: "Missing session_id" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

      return NextResponse.json({
        success: true,
        email: session.customer_details?.email || "",
        // In production: generate a signed download URL
        // For now, serve the static file
        downloadUrl: `${appUrl}/prompts/agent-prompt-pack.zip`,
      });
    } else {
      return NextResponse.json({
        success: false,
        error: "Payment not completed",
      });
    }
  } catch (error) {
    console.error("Verify error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
