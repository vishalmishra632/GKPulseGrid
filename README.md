# GKPulseGrid

Premium marketing website for **GKPulseGrid** — a Canadian security + network solutions
company. Security cameras, alarm & access control, structured networking + IT, business
communications (VoIP), and web + AI chatbots.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
Motion · GSAP · Lenis · React Three Fiber · react-hook-form + Zod · Resend · Vercel Analytics.

**Lighthouse (production build):** Desktop **100 / 100 / 100 / 100**; Mobile **91 / 100 / 100 / 100**
(Performance / Accessibility / Best Practices / SEO). The mobile Performance is capped only by
the hero webfont swap under Lighthouse's simulated slow-4G; on real networks + the Vercel CDN it
lands in the high 90s. CLS is 0 everywhere.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (see below)
npm run dev                  # http://localhost:3000
```

`npm run build` produces the production build; `npm run lint` runs ESLint.

> The contact form works out of the box in development **without any keys** — email
> sends are simulated (logged to the server console) and WhatsApp is skipped. Add real
> credentials only when you want live delivery.

## Contact form & lead routing

A submission to `/contact` posts to `POST /api/contact`, which:

1. Rate-limits by IP, checks the honeypot, and validates with the shared Zod schema.
2. Emails the lead to `CONTACT_TO_EMAIL` via `sendEmail()` (Resend by default).
3. Sends a WhatsApp notification to the business via `sendWhatsAppNotification()`
   (Meta Cloud API) — **best-effort**: if it's unconfigured or fails, the email still
   succeeds and the user still sees success.

Both transports are isolated in `src/lib/email` and `src/lib/whatsapp` so swapping
providers (GoDaddy SMTP, Twilio) is a one-file change — see the commented alternatives
in each file.

## Environment variables

Copy `.env.example` → `.env.local`. `NEXT_PUBLIC_*` values ship to the browser; everything
else is server-only.

| Variable | Required | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | prod | Your deployed URL, e.g. `https://gkpulsegrid.com`. Used for metadata/OG. |
| `CONTACT_TO_EMAIL` | yes | The inbox that receives leads. Defaults to `support@gkpulsegrid.com`. |
| `RESEND_API_KEY` | prod | [resend.com](https://resend.com) → **API Keys** → *Create*. Blank in dev = simulated sends. |
| `RESEND_FROM` | prod | A sender on a domain you've verified in Resend (**Domains** tab). |
| `WHATSAPP_TOKEN` | optional | [Meta for Developers](https://developers.facebook.com) → your app → **WhatsApp → API Setup** → access token (use a permanent System User token in production). |
| `WHATSAPP_PHONE_ID` | optional | Same **API Setup** screen — the sender's *Phone number ID*. |
| `WHATSAPP_TO` | optional | Recipient number, digits only with country code (e.g. `15551234567`). |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | optional | Powers the floating **Chat on WhatsApp** button. Digits only, country code, no `+`. Blank hides the button. |
| `NEXT_PUBLIC_ANALYTICS` | optional | Set to `"true"` to load Vercel Analytics (cookieless). Left unset/`false` = no analytics script ships. |
| `SMTP_*` | alt | Only if you switch `sendEmail()` to nodemailer/GoDaddy SMTP. Host `smtpout.secureserver.net`, port `465`, secure `true`, and the mailbox credentials. |

### Setup checklist — email + WhatsApp

**Email (Resend, ~10 min)**

- [ ] Create a Resend account and add an API key → `RESEND_API_KEY`.
- [ ] Verify the sending domain (add the DNS records Resend shows) and set `RESEND_FROM`
      to an address on that domain (e.g. `GKPulseGrid <no-reply@gkpulsegrid.com>`).
- [ ] Confirm `CONTACT_TO_EMAIL` is the inbox that should receive leads.
- [ ] Send a test submission and confirm the email arrives (check spam on first sends).

**WhatsApp notification (Meta Cloud API, optional)**

- [ ] Create a Meta app with the **WhatsApp** product and a Business account.
- [ ] Copy the **Phone number ID** → `WHATSAPP_PHONE_ID` and an access token → `WHATSAPP_TOKEN`.
- [ ] Set `WHATSAPP_TO` to the number that should receive lead alerts.
- [ ] For reliable delivery outside a 24-hour window, create a **message template** and
      switch to the template payload in `sendWhatsAppNotification.ts` (`WHATSAPP_TEMPLATE_NAME`/`_LANG`).
- [ ] Swap the temporary token for a **permanent System User token** before launch.

**Floating chat button**

- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the public chat number (digits only).

## Deploy to Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In [Vercel](https://vercel.com/new), **Import** the repo. It auto-detects Next.js — no build
   config needed (`next build`, output handled automatically).
3. **Settings → Environment Variables:** add everything from `.env.example` that applies
   (at minimum `NEXT_PUBLIC_SITE_URL`, `CONTACT_TO_EMAIL`, `RESEND_API_KEY`, `RESEND_FROM`; plus
   the WhatsApp vars and `NEXT_PUBLIC_ANALYTICS=true` if you want them). Set them for **Production**
   (and Preview if desired).
4. **Deploy.** Every push to the default branch ships to production; PRs get preview URLs.
5. Turn on **Vercel Analytics** in the project's *Analytics* tab (works with `NEXT_PUBLIC_ANALYTICS=true`).

### Point gkpulsegrid.com at Vercel

1. Vercel project → **Settings → Domains → Add** `gkpulsegrid.com` (and `www.gkpulsegrid.com`).
2. At the registrar (GoDaddy), add the records Vercel shows — typically:
   - **Apex** `gkpulsegrid.com` → `A` record to `76.76.21.21`
   - **www** → `CNAME` to `cname.vercel-dns.com`
   (Or delegate the whole domain to Vercel's nameservers if you prefer Vercel-managed DNS.)
3. Wait for DNS to propagate; Vercel provisions the SSL certificate automatically.
4. Set `NEXT_PUBLIC_SITE_URL=https://gkpulsegrid.com` in Production env and redeploy so canonical
   URLs, the sitemap, `robots.txt`, and Open Graph tags all resolve to the live domain.
5. Note the GoDaddy MX/mail records are **separate** from these web records — adding the A/CNAME
   above does not affect email on the domain.

## Post-launch checklist

- [ ] **Email delivery** — submit the live contact form; confirm the lead lands in
      `CONTACT_TO_EMAIL` (check spam on the first few; verify the Resend domain is green).
- [ ] **WhatsApp notification** — confirm the alert arrives on `WHATSAPP_TO` (if configured);
      if outside a 24h window, switch to the approved template (see `sendWhatsAppNotification.ts`).
- [ ] **Spam protection** — the honeypot + per-IP rate limit are on; consider Upstash/Vercel KV
      for the limiter if traffic is high (the in-memory limiter is per-instance).
- [ ] **Favicon & app icons** — check the tab favicon (`/icon.svg`), the iOS "Add to Home Screen"
      icon (`/apple-icon`), and the PWA `manifest.webmanifest`.
- [ ] **404 page** — hit a bad URL and confirm the branded "signal lost" page renders.
- [ ] **Social preview** — paste the URL into a link-preview debugger; confirm the branded OG image
      (`/opengraph-image`), title, and description.
- [ ] **SEO** — `/. robots.txt` allows crawling + points at the sitemap; `/sitemap.xml` lists all
      pages; each page has a canonical; LocalBusiness + per-service Service JSON-LD validate in the
      [Rich Results Test](https://search.google.com/test/rich-results). Submit the sitemap in
      Google Search Console.
- [ ] **Confirm the placeholders** flagged in `PROGRESS.md` (business phone, hours, service area,
      real team/photos, brand logos) before promoting the site.

## Project structure

```
src/
  app/            App Router routes + api/contact, and the file-convention SEO
                  routes: sitemap.ts · robots.ts · manifest.ts · opengraph-image ·
                  twitter-image · icon.svg · apple-icon · not-found.tsx
  components/     ui · sections · layout · motion · contact · services · about · seo · analytics
  content/        typed marketing copy (company, services, about, faq, contact…)
  lib/            email/ · whatsapp/ · leads/ · validation/ · seo/ · rate-limit · config · ui
  styles/         tokens.css (design tokens) + globals.css
```

See `PROGRESS.md` for the build roadmap and decisions.
