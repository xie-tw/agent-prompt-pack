import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not set");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
  typescript: true,
});

export const PRICE_AMOUNT = parseInt(
  process.env.NEXT_PUBLIC_PRICE_AMOUNT || "1500",
  10
);
export const CURRENCY = "usd";
export const PRODUCT_NAME = "Agent Prompt Pack";
export const PRODUCT_DESCRIPTION =
  "100+ battle-tested AI Agent System Prompts for every use case. One-time purchase, lifetime access.";
