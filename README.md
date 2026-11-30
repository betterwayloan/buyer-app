# Put the app on app.betterwayloan.com.au (about 15 minutes, free)

## Option A: GitHub Pages (uses the BetterWayLoan GitHub)
1. On github.com, open the BetterWayLoan account → **New repository** → name it `buyer-app` → set it to **Public** → Create.
2. Click **"uploading an existing file"** and drag in **everything in this folder**, including `CNAME`. Then click Commit.
3. Go to Settings → **Pages** → Source: `Deploy from a branch` → Branch: `main` / root → Save.
4. Under **Custom domain**, it should already show `app.betterwayloan.com.au`. Tick **Enforce HTTPS** once it's available.
5. At your domain registrar (wherever betterwayloan.com.au is managed), add one DNS record:
   - Type: **CNAME** · Name: **app** · Value: **<your-github-username>.github.io**
6. Wait 10–60 minutes, then open **https://app.betterwayloan.com.au**.

## Option B: Vercel (also free, faster)
1. vercel.com → sign in with GitHub → **Add New → Project** → import `buyer-app` → Deploy.
2. Project → Settings → **Domains** → add `app.betterwayloan.com.au`.
3. Add the DNS record Vercel shows (a CNAME to `cname.vercel-dns.com`).

## The links you'll use
- **Desktop:** https://app.betterwayloan.com.au opens the full platform demo (all tabs).
- **Phone or QR code:** opens the buyer app full-screen. It can be added to the home screen.
- **Force the buyer view:** https://app.betterwayloan.com.au/?app=buyer

## Note
This is the demo build. Integrations are simulated, and the demo data is saved in the visitor's browser. For real buyers, follow Step 2 in `DEPLOY.md`.

## Loan-check QR (no property needed)

`qr-loan-check.png` opens `https://betterwayloan.com/loan-check`, which the platform redirects to this app with `?app=buyer&check=loan` (at the address in its `BUYER_APP_URL` setting, the same one the site's "Open the app" button uses). `/loan-check?buy=1` is for buyers with no current loan.

The shopper verifies their mobile, receives the Credit Guide, and answers the fewest questions that decide the result: property value, balance owing, current lender and rate, fixed or variable, monthly repayment and years left (both optional), how they repay, and what matters most. Then the website's own Loan Health Score questions, scored the same way (optional, one tap each). The app then:

- matches their LVR, owner-occupied or investment use, and P&I or interest-only repayments against each product's published tier, and lists the products that don't fit along with the reason;
- recommends one product (the lowest interest rate among the loans that fit and have every feature they asked for; equal rates go to the lower comparison rate), gives the reasons, and labels it preliminary pending the broker's best-interests check;
- shows the monthly saving against their current rate, and how much sooner they'd be debt-free if they keep paying what they pay now;
- sends every answer, the recommendation and the products considered to the broker's lead (`PATCH /api/app/leads/<ref>`, stage `indicative`, `data.facts`), then asks them to book an appointment. The platform emails the broker when the check completes, and emails and texts when an appointment is requested.

Public rates only: the products are MyState Bank's published rate sheet (effective 12 November 2026). Broker-only rate sheets ("not for customer distribution") must never be added to this repository, because every file here is served to the public.

Before go-live, set the broker's **credit representative number** (and optionally a booking link) in the dashboard's broker settings. The disclosure line reads it from there.

The result also shows the remaining term against the new loan term (the shopper can choose 25 to 40 years), a
"Your potential savings" box (interest saved a month and a year, repayments now against new, interest left to pay
on each, years sooner) and "Ways to lower your monthly repayments": switch rate, reset the term, roll in other
debts, interest only, use the offset, each with its new monthly amount, the change and its trade-off.

Lenders come from the platform's catalogue (`betterwayloan-platform/lenders/*.json`, one file per lender); the
products built into this file are only the fallback when the platform cannot be reached.
