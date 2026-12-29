# Supabase Setup Guide — Portfolio Inquiry Management

This guide walks you through connecting your portfolio's **Contact Inquiry Form** (`src/pages/ContactPage.tsx` + `src/lib/inquiries.ts`) to a live Supabase PostgreSQL database.

> **Important Security Note:** The frontend uses **only** the public `anon` / publishable key. Never put a `service_role` key, database password, or private secret in `VITE_*` variables or frontend code.

---

## 1. Create a Supabase Project
1. Sign in at [supabase.com](https://supabase.com/) and click **New Project**.
2. Choose your organization, name the project (e.g. `gowrish-portfolio`), set a strong database password, and select a region close to your audience (e.g. `ap-south-1` Mumbai).
3. Wait ~1–2 minutes for the database to provision.

## 2. Open the SQL Editor & Execute `inquiries.sql`
1. In the left sidebar of your Supabase Dashboard, click **SQL Editor**.
2. Click **New query**.
3. Copy the entire contents of `supabase/inquiries.sql` from this repository and paste it into the editor.
4. Click **Run** (or `Ctrl+Enter`).
5. Confirm it succeeds without errors. This creates `public.inquiries` with:
   - `NOT NULL` and `CHECK` length/format constraints
   - `REVOKE ALL` + `GRANT INSERT` only for `anon` and `authenticated`
   - Row Level Security (`ENABLE ROW LEVEL SECURITY`) with an `INSERT`-only policy and **zero** `SELECT`/`UPDATE`/`DELETE` policies for public users.

## 3. Obtain Your Project URL & Publishable/Anon Key
1. In the left sidebar, go to **Project Settings** → **API** (or **Data API** / **API Keys**).
2. Copy:
   - **Project URL** (looks like `https://your-project-id.supabase.co`)
   - **anon public** (publishable) key.

## 4. Configure `.env.local` for Local Development
1. In `D:\portfolio\zip`, create a file named `.env.local` (ignored by `.gitignore` — never commit it).
2. Add:
   ```env
   VITE_SUPABASE_URL="https://your-project-id.supabase.co"
   VITE_SUPABASE_ANON_KEY="your-anon-publishable-key"
   VITE_WHATSAPP_NUMBER="919677114805"
   ```
3. Restart `npm run dev` so Vite picks up the new variables.

## 5. Configure Vercel Environment Variables
1. Open your existing Vercel project connected to `Gowrish-Chandran-005/portfolio-fordesign`.
2. Go to **Settings** → **Environment Variables**.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (and optionally `VITE_WHATSAPP_NUMBER`) for **Production** (and Preview if desired).

## 6. Redeploy After Adding Variables
- In Vercel **Deployments**, click the `...` menu on the latest deployment and choose **Redeploy** (Vite bakes `VITE_*` variables into the bundle at build time, so a redeploy is required).

## 7. Submit a Test Inquiry & Inspect the Database
1. Open your live site (`https://portfolio-fordesign.vercel.app/#contact`).
2. Notice the status pill now reads **Database Connected** (instead of *Direct Email Fallback*).
3. Fill out the form and click **Send Inquiry**.
4. In Supabase Dashboard → **Table Editor** → `inquiries`, confirm your test row appears.

## 8. Verify Anonymous `SELECT` Is Blocked
Run this check in your terminal or browser console (replacing with your URL and anon key):
```bash
curl "https://YOUR_PROJECT_ID.supabase.co/rest/v1/inquiries?select=*" \
  -H "apikey: YOUR_ANON_KEY" \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```
Expected result: `401` / `403` permission denied (or empty error because `SELECT` is revoked and no `SELECT` RLS policy exists).

## Spam & Rate-Limiting Notes
- The client form includes a 30-second duplicate-submission guard and an invisible honeypot field.
- Database-level rate limiting is **not** enabled by default in `inquiries.sql`; if you receive spam later, add a Cloudflare/Vercel WAF rate limit or a Supabase Edge Function with Turnstile verification.
