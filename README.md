# Agent Prompt Pack

**100+ AI Agent System Prompts. One Price. Forever.**

A Next.js 14 paid digital product site with Stripe checkout and Supabase order tracking.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v3
- **Payments:** Stripe Checkout
- **Database:** Supabase (order tracking)
- **Language:** TypeScript

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your real keys:

```bash
cp .env.local.example .env.local
```

Required variables:
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe Dashboard → Developers → API keys
- `STRIPE_SECRET_KEY` — from Stripe Dashboard
- `STRIPE_WEBHOOK_SECRET` — from Stripe Dashboard → Webhooks
- `NEXT_PUBLIC_APP_URL` — your deployment URL (or `http://localhost:3000` for local)
- `SUPABASE_URL` — from Supabase project settings
- `SUPABASE_ANON_KEY` — from Supabase project settings

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Test Stripe webhooks locally

```bash
# Install Stripe CLI
stripe listen --forward-to localhost:3000/api/webhook
```

Use Stripe test card: `4242 4242 4242 4242`

## Project Structure

```
app/
  page.tsx              # Landing page
  success/page.tsx      # Post-payment success + download
  api/
    checkout/route.ts   # Creates Stripe Checkout Session
    webhook/route.ts    # Handles checkout.session.completed
    verify/route.ts     # Verifies payment for success page
components/
  Hero.tsx              # Above the fold CTA
  Features.tsx          # Categories + prompt previews
  Pricing.tsx           # Pricing card with CTA
  FAQ.tsx               # Accordion FAQ
lib/
  stripe.ts             # Stripe client + constants
  supabase.ts           # Supabase client + helpers
public/
  prompts/              # Place agent-prompt-pack.zip here
```

## Production Checklist

- [ ] Replace placeholder Stripe keys with real ones
- [ ] Set up Supabase `purchases` table (see below)
- [ ] Upload `agent-prompt-pack.zip` to `public/prompts/`
- [ ] Configure Stripe webhook endpoint in dashboard
- [ ] Set `NEXT_PUBLIC_APP_URL` to production URL
- [ ] Deploy to Vercel / Railway / similar

## Supabase Table Setup

```sql
create table purchases (
  id uuid default gen_random_uuid() primary key,
  stripe_session_id text unique not null,
  email text not null,
  amount integer not null,
  status text not null default 'completed',
  download_token text unique not null,
  created_at timestamptz default now()
);
```

## Deploy to Vercel

```bash
npx vercel --prod
```
