# ANNGIE Storefront

A Next.js storefront for Angie Shirhabs (ANNGIE), populated from the supplied enterprise profile and product catalogue. The public homepage, product catalogue, product detail pages and Our Story page use the supplied logo, packaging photographs, verified product names, pack sizes and listed prices.

## Run locally

1. Install Node.js and dependencies with `npm install`.
2. Copy `.env.local.example` to `.env.local` if you need a custom WhatsApp chatbot URL.
3. Run `npm run dev` and open `http://localhost:3000`.

## Ordering on WhatsApp

All Shop Now calls to action and product inquiry buttons open ANNGIE at **+91 93669 30085** with a prefilled enquiry. The number is from the supplied profile/catalogue. To route to a chatbot provider/deep link, set `NEXT_PUBLIC_WHATSAPP_CHATBOT_URL` in `.env.local` and deployment settings; it overrides the phone link.

Availability, delivery charges and payment arrangements are not specified in the source files. The site asks customers to confirm these directly with ANNGIE. Product ingredients are not shown because the catalogue/profile do not provide verified ingredient lists for each item. The Chicken Pickle appears in the catalogue text without a clear price/size pairing or corresponding product photo, so it is not listed for online order until those details are confirmed.

## Data and deployment note

The supplied source project includes development/demo order handling and seeded storefront data. It still needs production database/authentication, owner authorization, secure inventory/order processing and deployment configuration before live orders are accepted. No Razorpay integration is required for the current WhatsApp-first ordering flow.

## Persistent website order storage

Orders are saved to Supabase before the WhatsApp order message opens. The API checks product IDs and prices against the published catalogue, recalculates the subtotal, and enforces the ₹250 minimum on the server. WhatsApp orders are saved with the `AWAITING_WHATSAPP` status until ANNGIE confirms them. COD checkout orders are saved with the `PLACED` status.

Before enabling live orders:

1. Run `supabase/migrations/20261205000100_create_website_orders.sql` in the Supabase Dashboard SQL Editor.
2. Add `SUPABASE_SERVICE_ROLE_KEY` as a server-only environment variable in Vercel. Do not prefix it with `NEXT_PUBLIC_` and do not put it in browser code.
3. Add the Supabase project URL and anon/publishable key as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel for customer signup and login.
4. Redeploy after setting the environment variables.

The order tables have row-level security enabled and no public read policies. The database write function is granted only to the server's `service_role` client. Public order listing remains disabled; owner order management is a separate future task.
