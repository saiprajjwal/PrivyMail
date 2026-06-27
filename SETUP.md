# PrivyMail — Setup Guide

## 1. Clone & install

```bash
cd privymail
npm install
cp .env.local.example .env.local
```

## 2. Supabase

1. Create a new project at https://supabase.com
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Copy your project URL and keys into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` — Project Settings → API → Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Project Settings → API → anon/public key
   - `SUPABASE_SERVICE_ROLE_KEY` — Project Settings → API → service_role key (keep secret)
4. In **Authentication → URL Configuration**, set your Site URL (e.g. `http://localhost:3000`)

## 3. Mailgun inbound email

1. Create a Mailgun account and add your domain (e.g. `privymail.com`)
2. Go to **Receiving → Routes** and add a route:
   - **Expression**: `match_recipient(".*@privymail.com")`
   - **Action**: `forward("https://your-app.com/api/webhooks/mailgun")`
3. Go to **Webhooks** and copy the **HTTP webhook signing key** into `MAILGUN_WEBHOOK_SIGNING_KEY`
4. Set MX records on your domain to point to Mailgun's mail servers

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000

## 5. Deploy (Vercel)

```bash
vercel deploy
```

Set all env vars in Vercel dashboard under Project → Settings → Environment Variables.

## 6. Stripe (future)

The codebase is Stripe-ready. Add these env vars when you're ready to add billing:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

## Project structure

```
src/
  app/
    page.tsx                        # Landing page
    login/page.tsx                  # Auth (sign in / sign up)
    dashboard/
      layout.tsx                    # Sidebar layout
      page.tsx                      # Overview stats
      aliases/page.tsx              # Alias management
      inbox/page.tsx                # Email inbox
      settings/page.tsx             # Account settings
    api/
      aliases/route.ts              # Generate & list aliases
      webhooks/mailgun/route.ts     # Inbound email webhook
  components/ui/
    AliasesClient.tsx               # Interactive alias list
    InboxClient.tsx                 # Email inbox viewer
    SettingsClient.tsx              # Settings form
    SignOutButton.tsx               # Sign out button
  lib/
    alias-generator.ts              # Name-based alias generation
    supabase/
      client.ts                     # Browser Supabase client
      server.ts                     # Server Supabase client
  types/
    database.ts                     # TypeScript types for Supabase
  middleware.ts                     # Auth protection for /dashboard
supabase/
  schema.sql                        # DB schema + RLS policies
```
