# GKPulseGrid — Build Progress

Single source of truth for the multi-phase build. Read this at the start of every
session. After each phase: check off completed items, record decisions, and list
what's still pending.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 ·
Motion · GSAP · Lenis · React Three Fiber + drei · react-hook-form + Zod · nodemailer (GoDaddy/Titan SMTP) · next-themes · Vercel Analytics · deployed on Vercel.

**Status: ✅ COMPLETE / launch-ready** — plus post-launch **dark + light theming** (default dark) and an **interactive 3D camera** on the Security hero. All seven phases delivered; Lighthouse (prod build) **Desktop 100/100/100/100**, **Mobile 91/100/100/100**; WCAG 2.1 AA verified with axe **in both themes (0 violations on all routes)**. Full SEO, a custom 404, and a branded icon set are in place. Go-live steps + post-launch checklist live in `README.md`.

> **Email note:** the contact form sends via GoDaddy SMTP through nodemailer (was Resend), and a live send is **verified working** ✅. Key gotcha: GoDaddy's Titan/Professional Email authenticates through **`smtpout.secureserver.net`** (port 465, SSL) — NOT `smtp.titan.email` (which returns `535 authentication failed`). `SMTP_PASSWORD` is the mailbox password. For production, set the `SMTP_*` vars in Vercel (and rotate the password, which was shared in chat).

> The client's numbered briefs don't map 1:1 to this roadmap. The "Phase 1" brief
> built the design system + shell (roadmap Phase 1, which absorbed Phase 2). The
> "Phase 2" brief built the full homepage, which maps to roadmap **Phase 3**
> (Hero + 3D) and **Phase 4** (Content Sections). Both are delivered.

---

## Phase 0 — Foundation & Tooling ✅
- [x] Scaffold Next.js (App Router, TypeScript strict, ESLint, `src/`, `@/*` alias)
- [x] Tailwind CSS v4 wired via `@tailwindcss/postcss` (CSS-first, no JS config)
- [x] Dependencies installed: motion, gsap, @gsap/react, lenis, three, @react-three/fiber v9, @react-three/drei v10, react-hook-form, zod
- [x] Feature-based folders: `components/{ui,sections,three,motion}`, `lib`, `styles`, `content`
- [x] Design tokens in `styles/tokens.css` — colour ramps, semantic colours, signal gradient, fluid type, spacing, radii, shadows/glows, motion — exposed as Tailwind utilities + CSS variables
- [x] Self-hosted fonts via `next/font` — Space Grotesk (display) + Inter (body)
- [x] Accessible base layer: dark colour-scheme, visible focus ring, `prefers-reduced-motion` handling
- [x] Typed content (`content/company.ts`, `content/services.ts`) and config (`lib/config/site.ts`)
- [x] Shared Zod contact schema (`lib/validation/contact.ts`)
- [x] `.env.example` documenting email (SMTP) + WhatsApp + site env vars
- [x] `CLAUDE.md` project context and this `PROGRESS.md`
- [x] `npm run build` and `npm run dev` succeed with zero errors/warnings

## Phase 1 — Design System, Motifs & Global Shell ✅
- [x] Class-merge foundation: `cn()` (clsx + tailwind-merge with custom token groups); lucide-react
- [x] UI primitives: Button (4 variants/3 sizes/loading/icons/polymorphic link), Card, GlassCard, Badge, Tag, Icon, Input, Textarea, Select, FormField, Container, Section, SectionHeading, GradientText, GlowDivider, StatCounter
- [x] Motion primitives: `MotionProvider` (reducedMotion="user"), `Reveal`/`RevealGroup`/`RevealItem`, `Parallax`, `SmoothScroll` (Lenis, always-mounted, reduced-motion aware)
- [x] Signature motifs: animated `GridBackground` + deterministic pulsing `NetworkNodes` (reduced-motion aware, hydration-safe)
- [x] Global shell: sticky transparent→solid `Header` with accessible Services disclosure + "Get a Free Quote" CTA + focus-trapped animated `MobileDrawer`; `Footer` with brand/links/contact/socials; skip link + `scroll-padding-top`
- [x] Variants, interaction states, and visible focus styles on every primitive
- [x] Hidden `/styleguide` route (noindex) rendering every primitive + motif
- [x] Adversarial multi-agent review (a11y/design/responsive/code); all in-scope findings fixed; `npm run build` + `lint` clean; verified visually at 375/768/1440

## Phase 2 — Layout Shell ✅ (delivered within Phase 1)
- [x] Responsive header with sticky nav and accessible mobile menu
- [x] Footer with contact and services
- [x] Lenis smooth-scroll provider, skip link
- [x] Signature animated network-grid background (2D)

## Phase 3 — Hero & 3D Network Field ✅ (the "Phase 2" homepage brief)
- [x] Hero: value-prop headline (LCP-safe static text), sub-headline, two CTAs, trust signals, staggered entrance
- [x] React Three Fiber node field — deterministic points + links + travelling signal pulses, additive glow, pointer parallax; lazy-loaded (`ssr: false`), no MSAA, dpr ≤ 1.5, paused off-screen / on hidden tab, texture disposed on unmount
- [x] Fallbacks: 2D `NetworkNodes` motif on mobile / reduced motion; grid-only until mounted (no 2D→3D flash)

## Phase 4 — Content Sections ✅ (the "Phase 2" homepage brief)
- [x] Sections: TrustBar (sector strip), ServicesOverview (5 bento cards), WhyGKPulseGrid, Process (timeline), ImpactStats (count-up), Testimonials, ServiceArea (coverage map), FinalCta
- [x] All copy in typed `content/home.ts`; scroll-reveal on every section; responsive 375 → 4K with no overflow
- [x] Lenis anchor-scroll with header offset; `npm run build` + `lint` clean; 5-agent adversarial review applied

## Services Pages ✅ (the "Phase 3" brief)
- [x] `/services` index — hero, per-service accent-tinted cards with feature highlights, a featured "modern edge" web-AI card, and a consult CTA
- [x] `/services/[slug]` dynamic route — `generateStaticParams` + `dynamicParams=false` (5 pages prerender as SSG) + async `generateMetadata`
- [x] Shared `ServicePageTemplate` (hero · what's-included · benefits · who-it's-for · process · related · CTA), split into small section presenters
- [x] Unique per-service accent (overrides `--color-accent(-2)` on the template root) + a distinct `ServiceHeroVisual` per service — camera viewport / access diagram / network topology / call ripples / browser + chatbot
- [x] Genuinely specific copy in typed `content/service-details.ts` (5 parallel copywriter agents); nav / footer / homepage service links now resolve
- [x] `npm run build` + `lint` clean; 4-agent adversarial review applied; verified at 375 / 768 / 1440

## About & FAQ Pages ✅ (the "Phase 4" brief)
- [x] `/about` — story (locally owned, one roof) with a facts panel + mission lede, values, a "usual way vs the GKPulseGrid way" contrast, an animated stats band, service-area coverage, team monogram cards (editable placeholders), a partners/brands strip, and a CTA
- [x] `/faq` — accessible `Accordion` (button-in-heading, `aria-expanded`/`aria-controls` that always resolves, Up/Down/Home/End roving focus, inset focus ring, grid-rows height animation + `inert` when closed) grouped into 3 categories + a "still have questions?" CTA
- [x] A standalone `WhyChooseUs` contrast section (full-stack vs single-trade)
- [x] All copy in typed `content/about.ts` + `content/faq.ts` (3 parallel copywriter agents); nav About → `/about`, FAQ added to the footer
- [x] Shared extractions to stay DRY: `PageHero`, `StatsBand`, `CoverageSection`, `CoverageMap` (homepage + about now share them)
- [x] `npm run build` + `lint` clean; 4-agent adversarial review applied; verified at 375 / 768 / 1440

## Phase 5 — Contact & Lead Routing ✅
- [x] `/contact` — `PageHero` + a two-column layout (form + business-info sidebar): reach-us channels, placeholder hours, service area, a WhatsApp shortcut, and trust reassurance
- [x] Contact form (react-hook-form + `zodResolver`) sharing the Zod schema with the server; idle → submitting → success → error states (no `alert()`), submit disabled + `aria-busy` while sending, inline field errors
- [x] `POST /api/contact` (Node runtime): rate-limit → honeypot → **same Zod schema** server-side → email → WhatsApp → clean JSON; email failure returns 502, everything else best-effort
- [x] `sendEmail()` abstraction — Resend by default, **dev-simulation** when no key, commented nodemailer/GoDaddy-SMTP alternative
- [x] `sendWhatsAppNotification()` abstraction — Meta Cloud API (text), **graceful skip** on missing creds or failure, commented template + Twilio alternatives
- [x] Anti-spam: hidden honeypot (silently accepted, never sent) + basic in-memory per-IP sliding-window rate limit (5 / 60s)
- [x] Floating "Chat on WhatsApp" button on every page (root layout), `NEXT_PUBLIC_WHATSAPP_NUMBER`-driven, hidden when unset, safe-area aware, below header/drawer
- [x] Site-wide "Get a quote" / Contact CTAs repointed from `/#contact` to the real `/contact`
- [x] `.env.example` + `README.md` document every var (Resend, SMTP alt, WhatsApp Cloud API, public number) with where to get each + a setup checklist
- [x] Verified: happy/validation/honeypot/rate-limit API paths, `npm run build` + `lint` clean, responsive at 375 / 768 / 1440 with form success + validation states

## Phase 6 — Motion, Polish & Accessibility ✅
Audit-and-refine pass across the whole site (5-dimension parallel code audit + a
programmatic browser sweep at 320/360/375/414/768/1024/1280/1440/1920/2560 +
mobile landscape). What was audited and fixed:

**Motion consistency**
- [x] Shared `motionStagger` token scale (tight/base/loose); `RevealGroup` defaults to it, and all three hero variants now cascade at one rhythm (`loose`)
- [x] Hero headline is a bare (non-`RevealItem`) child of the group on `PageHero` + `ServiceHero`, so the LCP text paints immediately (matching the homepage hero) instead of fading in behind the stagger
- [x] `/contact` body now uses the shared scroll-reveal like every other section

**GSAP scroll sequence (tasteful, not gratuitous)**
- [x] Process timeline: a `ProcessConnector` client leaf draws the connector hairline left→right with a "signal" pulse riding its leading edge, scrubbed to scroll and synced to Lenis. Desktop + motion only; renders fully-drawn and static under reduced motion or below `lg` (kept a thin leaf that takes no step data, so the steps stay server-rendered)

**Micro-interactions**
- [x] `Magnetic` CTA wrapper (spring-follow toward the cursor, inert on touch + reduced motion) on the key CTAs: homepage hero primary, homepage final CTA, and the persistent header CTA
- [x] Smooth page-to-page transitions via `app/template.tsx` (fade + lift), skipping the very first paint so initial-load LCP is untouched
- [x] Header nav links gained a hover surface (matching the dropdown/drawer); tappable cards gained an `active:` press state; form fields' focus ring aligned to solid accent; drawer close-button focus ring gained the standard offset
- [x] Header CTA bumped `sm`→`md` (44px)

**Responsive**
- [x] Fixed the one overflow found (`/contact` +2px at 320px) via `min-w-0` grid columns + wrapping the email token; re-swept every width → **zero horizontal overflow anywhere**
- [x] Tap targets: header logo, mobile-drawer sub-links, drawer close, and footer links all brought to ≥44px (footer utility links ≥24px, WCAG 2.5.8)

**Accessibility**
- [x] `NavDropdown` now opens on focus and, on Escape, closes **and restores focus to the trigger** (was stranding focus on a hidden submenu link)
- [x] Reduced-motion verified end-to-end: the R3F field, GSAP connector, and StatCounter count-up all short-circuit; the connector renders static; no page errors

**Performance / hydration**
- [x] `node-pulse` keyframe is opacity-only now (no SVG `scale` inside the drop-shadow-filtered group → no per-frame filter re-raster on the low-power 2D fallback)
- [x] `StatCounter` number formatting pinned to `en-CA` (removes a latent hydration mismatch once a stat reaches ≥1000)
- [x] Console verified clean (0 errors) on all six routes on single clean loads, incl. reduced motion; `npm run build` + `lint` clean

## Phase 7 — Performance, SEO & Launch ✅

**Performance**
- [x] Removed the unused `@react-three/drei` dependency (−38 packages)
- [x] Deferred the 3D WebGL bundle to browser idle (`requestIdleCallback`) so the ~860ms three.js parse/init never blocks first paint/hydration → **desktop TBT 560ms → 0ms, Performance 74 → 100**
- [x] Loaded the display font as a single **variable** file (was 4 static weights) so the hero-headline weight is in the one preloaded file
- [x] Confirmed there are **no raster content images** (all SVG/CSS motifs) — `next/image` is N/A; the only generated images (OG, apple-icon) are build-time PNGs
- [x] **CLS = 0** on every page; desktop LCP 0.7s, mobile LCP 3.5s (webfont swap under simulated slow-4G only)

**SEO**
- [x] Per-page metadata via a shared `pageMetadata()` helper — title, description, **canonical**, Open Graph + Twitter — on home, services, about, faq, contact, and each service detail
- [x] Site-wide OG/Twitter defaults + `robots` + `theme-color` in the root layout
- [x] Branded **OG image** generated with `next/og` (`opengraph-image` + `twitter-image` re-export)
- [x] `sitemap.xml` (10 URLs) + `robots.txt` (allow all; disallow `/api/`, `/styleguide`; sitemap + host)
- [x] **JSON-LD**: `LocalBusiness` site-wide (contact, Canada service area, offer catalog) + `Service` per detail page — validated present via the head audit

**Accessibility (WCAG 2.1 AA)**
- [x] **axe-core: 0 violations** on all six routes + the 404 — colour-contrast on the dark theme passes
- [x] Keyboard-operable with visible focus, correct landmarks/headings/labels (carried from Phase 6)

**Analytics**
- [x] Vercel Analytics (cookieless) behind `NEXT_PUBLIC_ANALYTICS` — off in dev, ships only when `"true"`

**Launch prep**
- [x] Custom branded **404** (`not-found.tsx`, "signal lost"), noindexed
- [x] **Favicon/app-icon set**: branded `icon.svg`, `apple-icon` (Satori), `manifest.webmanifest`; removed the default Next favicon
- [x] README expanded: env table (+ analytics flag), Vercel deploy steps, gkpulsegrid.com DNS pointing, and a post-launch checklist
- [x] `npm run build` + `lint` clean; Lighthouse run + scores reported

---

## Post-launch — Dark + Light Theming & 3D Camera Showcase ✅

**Dark + Light mode (default dark)**
- [x] `next-themes` (class strategy) via a `ThemeProvider`; `suppressHydrationWarning` on `<html>` + the injected blocking script → **no flash** (verified: 0 console errors, correct theme pre-paint, choice persists across reload)
- [x] Tailwind v4 `@custom-variant dark (&:where(.dark, .dark *))` (the v4 replacement for `darkMode:'class'`) + a `.light` token-override block — the light theme is **re-tuned, not inverted**: cool near-white canvas, white cards, deep-navy text, deeper cyan/violet accent, faint dark grid line + hairlines, softer/cooler shadows
- [x] Animated sun/moon **theme toggle** in the header (rotate + cross-fade), mount-gated so SSR never mismatches; system preference respected
- [x] Theme-flipping fixes for the few hardcoded overlays (`white/xx` → `foreground/xx` + a `--color-hairline` token)
- [x] **Brand logo** wired in (`public/brand/`, theme-swapped via CSS so it works in the server-rendered footer, no flash): the client's transparent lockup on light; for dark I keyed out the supplied logo's baked navy background (luminance→alpha in .NET) and trimmed both to content so they sit cleanly with no box. `next/image` optimises the source PNGs down.
- [x] **Theme toggle** made a clearly-visible bordered icon button that always shows a glyph (it was rendering as an empty circle before mount). Note: a dark sticky-header variant was tried and **reverted** — it regressed the light-theme layout; the header stays the original transparent→solid theme-adaptive bar.
- [x] **Footer social buttons** rebuilt as premium filled brand chips — LinkedIn blue, real Instagram gradient, white glyphs, shadow + hover lift (per feedback); identical in both themes
- [x] **Email:** switched to GoDaddy SMTP via nodemailer and **verified a live send** — the working host is `smtpout.secureserver.net` (not `smtp.titan.email`)
- [x] Per-service accents made theme-adaptive — applied via `--svc-accent` + an `.accent-scope` rule (dark uses the raw brand accent; light `color-mix`-darkens it so the dark-tuned brights still pass contrast on white)
- [x] **axe WCAG 2.1 AA: 0 violations in BOTH themes** on /, /services, /services/[slug], /about, /faq, /contact; verified visually at 375/768/1440; the 3D scene lighting adapts per theme

**3D camera showcase (adapted from soo-solutions, re-skinned)**
- [x] `ANALYSIS.md` documents the source (100% procedural geometry — no models/textures/HDR, no GSAP) + the port plan
- [x] `CameraShowcase` — five morphing camera types (bullet/dome/turret/ptz/doorbell) with auto-rotate, pointer parallax, idle float, click/tap morph + shutter-flash; re-skinned to a dark charcoal device + cyan "pulse" ring; **theme-aware lighting** (moody cyan/violet rim in dark, bright studio on white in light — the device stays dark, which is correct)
- [x] Placed on the **Security & Surveillance** hero; lazy (`next/dynamic ssr:false`), desktop + motion only, offscreen-paused (frameloop + IntersectionObserver), dpr-capped, WebGL context released on unmount; **static SVG fallback** on mobile/reduced-motion; accessible dot controls (never depends on clicking the 3D)
- [x] Re-added `@react-three/drei`; dropped Bloom/postprocessing to protect the Lighthouse budget; `npm run build` + `lint` clean

**3D coverage field (homepage "Where we work")**
- [x] `CoverageField` promotes the homepage coverage section's flat SVG map to a live 3D field inside the existing `aspect-[5/4]` frame (CLS-safe by construction): six west→east province nodes as glowing sprites, additive links, a packet ping-ponging BC↔NS, and staggered "coverage radius" radar rings; **theme-aware** (additive cyan→violet glow on dark; deeper accents + normal blending on light so it doesn't wash out on white)
- [x] Nodes placed via R3F `viewport` so each lands at its exact screen fraction → province **labels are a plain DOM overlay** at the same `%` (crisp, no 3D-text cost, no fragile resize-sync/DOM-rect projection); one source of truth for node positions in `src/lib/coverage-field.ts` (SVG fallback + 3D + labels all read it)
- [x] Same guards as the other scenes: lazy `next/dynamic ssr:false`, desktop + motion only, `frameloop` paused off-screen (IntersectionObserver), dpr-capped, context freed on unmount; **SVG `CoverageMap` is the mobile/reduced-motion/pre-mount fallback**. Scoped to the homepage via a `CoverageSection interactive` prop — **/about keeps the flat SVG** (stays under the 3D-canvas ceiling). Extracted the shared glow-texture helper so hero + coverage share one copy. Verified: both themes render, mobile falls back, 0 console/hydration errors, build/lint/type-check clean
- [x] Chosen from a multi-agent design pass (map homepage → ideate across lenses → adversarial prune): picked because this section *is* the coverage story, and it avoids repeating the "signal-on-a-line" beat the hero/Process/FinalCta already carry

## Decisions
- **Theming:** dark is the source-of-truth in `tokens.css` (`@theme`); light is a `.light` override in `globals.css`, so the whole semantic-token system flips with one block. Only 3 hardcoded `white/xx` edges needed theme-flipping. Per-service accents can't be one value that passes on both canvases (bright-on-dark vs dark-on-light are incompatible), so they're darkened for light via `color-mix` in `.accent-scope` while keeping hue.
- **3D re-skin:** materials are fixed (a dark camera reads correctly on either canvas); only the *lighting/shadow/environment* changes with `resolvedTheme`. Kept it dependency-light (no postprocessing) and behind the same lazy/offscreen/mobile-fallback guards as the hero node field.
- **Fonts:** Space Grotesk (display) + Inter (body), self-hosted via `next/font/google`. The technical grotesk display reads as network/security; Inter is the legible UI workhorse.
- **Colour:** OKLCH throughout — keeps the cyan → violet gradient perceptually even and the neutral ramp on a steady cool-navy undertone.
- **Tokens:** `styles/tokens.css` is the source of truth for anything rendered. `lib/design-tokens.ts` mirrors only the motion values that JS runtimes (Motion/GSAP/R3F) need.
- **3D:** deferred to Phase 3 — lazy-loaded inside a `'use client'` wrapper with `next/dynamic({ ssr: false })`, which App Router requires.
- **Skill:** the `nexgen-frontend` skill is not installed in this environment; Phase 1 used `ui-ux-pro-max` for UI/UX guidance instead. Revisit if `nexgen-frontend` becomes available.
- **Class merge:** `cn()` uses `tailwind-merge` with our custom token groups registered (colour/text/spacing/shadow/animate) so a passed `className` reliably overrides a component default.
- **Motifs live as CSS, not JS:** grid + node motifs are pure CSS/SVG components (server-renderable, deterministic) — no `Math.random`, so no hydration mismatch.
- **Review process:** each phase ends with a multi-agent adversarial review (a11y / design / responsive / performance / code) + synthesis; findings are triaged and fixed before sign-off.
- **3D hero:** React Three Fiber, client-only (`ssr:false`), rendered only on desktop with motion allowed. Deterministic seeded field (hydration-safe), additive-blended glow, travelling signal pulses along links, pointer parallax. Perf guardrails: no MSAA, dpr ≤ 1.5, `frameloop` paused off-screen and on hidden tabs, glow texture disposed on unmount. Signal simulation state lives in refs (mutation-in-`useFrame` is the R3F pattern and satisfies the React 19 immutability lint rule).
- **Anchor scrolling (was deferred):** resolved — Lenis `anchors: { offset: -80 }` + `scroll-padding-top: 5rem` on `html`. One 80px offset; per-section `scroll-mt` removed as redundant.
- **StatCounter:** the final value is always in the DOM (SSR / no-JS / crawler correct); the count-up from zero is a progressive enhancement on scroll-in.
- **Client-only gates:** `useMounted` (via `useSyncExternalStore`) and `useMediaQuery` decide the 3D-vs-2D backdrop after mount, avoiding both a hydration mismatch and a setState-in-effect.
- **Service links:** service cards point to `/services/<id>` detail pages (a later phase); all in-page homepage anchors resolve today.
- **Trust bar:** honest sector strip (Retail, Healthcare, …) instead of fabricated client logos, per review.
- **Per-service accent:** each service page/card overrides `--color-accent`/`--color-accent-2` via inline style; CSS custom-property substitution recolours the gradient, glows, and accent utilities in that subtree from one shared template. Helper `accentVars()` in `lib/ui.ts`.
- **Service routes:** dynamic `/services/[slug]` with `generateStaticParams` + `dynamicParams=false` → 5 static pages; async `params`/`generateMetadata` per Next 16. Slugs reslugged to match public routes (`security-surveillance`, `network-it`, `web-ai-chatbots`, …); the zod contact enum, nav, and footer all derive from `serviceIds`.
- **Shared CTA band:** `CallToActionBand` is the single source for the closing gradient+grid CTA (homepage, services index, detail pages) — replaced three drifting hand-copies.
- **Distinct hero visuals:** `ServiceHeroVisual` renders a bespoke deterministic SVG per service so no two detail heroes read as the same asset recoloured.
- **Accordion:** WAI-ARIA disclosure — the panel stays mounted (so `aria-controls` always resolves), height animates via CSS grid-rows (`grid-rows-[0fr]`→`[1fr]`; reduced motion handled by the global transition-duration reset), and the closed panel is `inert` so its content leaves the tab order and the a11y tree. Up/Down/Home/End move focus between headers; inset focus ring avoids clipping.
- **Shared page shells (DRY):** `PageHero` (services / about / faq heroes), `StatsBand` (homepage + about), and `CoverageSection` + `CoverageMap` (homepage + about) were extracted so the same shell isn't hand-copied. The `Stat` content shape lives in `content/types.ts`.
- **Lead routing is provider-swappable:** each transport is isolated in one file. `sendEmail()` (`lib/email/`) uses Resend and returns an `EmailResult`; the nodemailer/GoDaddy-SMTP path lives as a commented block. `sendWhatsAppNotification()` (`lib/whatsapp/`) uses the Meta Cloud API and returns a `WhatsAppResult`; template + Twilio paths are commented. The `/api/contact` route composes a `Lead` (`lib/leads/`) and drives both. Swapping a provider is a one-file change with zero impact on the route or form.
- **Email is critical, WhatsApp is best-effort:** the route fails (502) only when email fails; a missing/failed WhatsApp send is logged and the submission still succeeds. This is deliberate — a lead must never be lost because WhatsApp isn't wired up yet.
- **Dev without keys just works:** with no `RESEND_API_KEY`, `sendEmail()` simulates the send (logs to the console) in development and fails loudly only in production; WhatsApp skips when creds are absent. So the whole happy path is testable locally with an empty `.env`.
- **Shared schema, both sides:** `lib/validation/contact.ts` is the single Zod source — `zodResolver` on the client and `safeParse` in the route. The honeypot field name (`website`) is exported from there too; it lives outside the schema so a filled value is inspected (and the request silently accepted, then dropped) rather than stripped.
- **Anti-spam:** hidden off-screen honeypot read from the submitted form element (no ref, satisfies the React 19 `react-hooks/refs` rule) + a dependency-free in-memory per-IP sliding-window limiter (5 / 60s). The limiter is per-instance — swap to Upstash/Vercel KV for hard guarantees at scale (noted in the file).
- **WhatsApp glyph + brand green:** added a `WhatsAppIcon` to `brand-icons.tsx` (lucide has no brand marks); the floating FAB uses the recognisable WhatsApp green (`#25d366`) intentionally off-palette for instant recognition — the one sanctioned raw-hex in the UI.
- **Contact is the single funnel:** every "Get a quote" / Contact CTA (header, drawer, hero, service pages, about, faq, homepage final band) now points at `/contact`; the old `/#contact` homepage-band anchors were retired.
- **GSAP is opt-in per animation, always reduced-motion-guarded:** the global CSS `prefers-reduced-motion` reset only disables CSS transitions/animations and (via `MotionConfig`) motion/react — it does NOT touch GSAP tweens, R3F `useFrame`, or manual rAF. So the one GSAP sequence (`ProcessConnector`) checks `matchMedia('(prefers-reduced-motion: reduce)')` itself and renders the final static state when reduced. ScrollTrigger is kept in sync with Lenis via `useLenis(() => ScrollTrigger.update())`.
- **Client leaves for GSAP under server sections:** a client component can't receive a Lucide icon component as a prop across the RSC boundary ("Functions cannot be passed to Client Components"), so `ProcessConnector` takes no step data and finds its ScrollTrigger trigger via `track.parentElement` — the step cards stay server-rendered.
- **Page transitions never cost LCP:** `app/template.tsx` skips the entrance on the very first paint (a module-scoped latch flipped in an effect) and animates only subsequent client navigations, and it's transform+opacity so it stays compositor-only.
- **Magnetic is reserved for key CTAs:** the `Magnetic` pull is applied only to the homepage hero primary, the homepage final CTA, and the persistent header CTA — applying it to every button across every page would read as gratuitous. It's pointer-only by nature and inert under reduced motion.
- **Motif pulse is opacity-only:** `node-pulse` no longer scales the SVG nodes — scaling inside the drop-shadow-filtered group re-rasterized the filter every frame on exactly the low-power devices that get the 2D fallback.
- **3D loads on idle, not on mount:** `HeroBackdrop` waits for `requestIdleCallback` before enabling the WebGL scene. The ~860ms three.js parse/init was the entire desktop TBT; moving it out of the first-paint/hydration window took desktop Performance from 74 → 100 while the node field still appears a beat after load. Still desktop-only + motion-only + paused off-screen/hidden-tab.
- **Variable display font:** Space Grotesk is loaded as one variable file (no discrete `weight` array) so the hero-headline weight lives in the single preloaded font file. The remaining mobile LCP (3.5s) is the `display: swap` re-paint under Lighthouse's simulated slow-4G — kept `swap` for brand fidelity over `optional` (which would show the fallback face on slow first loads); real networks/Vercel CDN land ~95+.
- **SEO is data-driven + DRY:** one `pageMetadata({title, description, path})` helper builds title/canonical/OG/Twitter for every route from `src/content`; structured data (`LocalBusiness` + `Service`) is generated in `lib/seo/structured-data.ts` and injected by a tiny `JsonLd` component (with `<`-escaping). The OG image is a single `next/og` route reused by `twitter-image`.
- **No raster images by design:** the visual language is entirely CSS/SVG (grid, node field, monogram avatars, text brand strip), so there are no `next/image` content assets to optimize — the only generated images are the build-time OG + apple-icon PNGs.
- **Icons render without external fonts:** the OG card uses `next/og`'s default font (custom fonts would need a build-time fetch); the apple-icon is pure divs + text (Satori choked on an `<img>` SVG data-URI, so that approach was dropped).
- **Analytics is opt-in + cookieless:** Vercel Analytics only mounts when `NEXT_PUBLIC_ANALYTICS="true"`, so nothing tracks in dev or before the client opts in.

## Open questions / TODO
- Provide real credentials to go live: `RESEND_API_KEY` + a verified `RESEND_FROM` domain, and the WhatsApp Cloud API `WHATSAPP_TOKEN` / `WHATSAPP_PHONE_ID` / `WHATSAPP_TO` (+ `NEXT_PUBLIC_WHATSAPP_NUMBER` for the FAB). See the README setup checklist.
- Decide WhatsApp delivery mode: a plain text message only lands inside a 24-hour session window; a **pre-approved template** is needed for reliable unsolicited lead alerts (payload already stubbed in `sendWhatsAppNotification.ts`).
- Confirm real business hours (placeholder in `content/company.ts`), phone number, and service area.
- Gather real service photography and brand assets.
- Confirm the final production domain for `NEXT_PUBLIC_SITE_URL`.

## Phase 6 — consciously not done / still imperfect (honest flags)
- **`Accordion` heading level is a hard-coded `<h3>`:** correct under the FAQ `<h2>` today, so a `headingLevel` prop was declined as speculative (YAGNI). Revisit only if the Accordion is mounted under a different heading depth.
- **WhatsApp FAB is last in tab/DOM order** (after the footer). Left as-is — it's a labelled, focus-ringed floating control, and last-in-order is a conventional FAB pattern — rather than adding a landmark or reordering the DOM.
- **`THREE.Clock deprecated` console *warning*** appears from three/drei internals (not our code, not an error). Harmless; would clear on a future three.js bump. No app console **errors** on any route.
- **GSAP used on Process only:** the hero already carries the 3D field + copy cascade, and `StatsBand` already counts up on scroll — adding GSAP there was judged gratuitous, so the scroll-sequence budget went to the Process connector.
- **Magnetic/glow is intentionally limited** to the three key CTAs (see Decisions) rather than every button.

## Deferred / follow-ups (address in later phases)
- **Art-direction polish:** more dynamic range between sections — e.g. a single hero-quote testimonial and an asymmetric "Why" list rather than uniform card grids; a signature shape motif (notched corner / grid keyline) on CTAs and cards. (Not motion/a11y — a visual-design pass.)
- **A11y polish:** `aria-labelledby` named-region landmarks on each `Section` (heading id → section).
- **Parallax:** the `Parallax` primitive exists but still isn't composed into any section; re-validate `useScroll` measurement before using it.
- **Tooling (optional):** a build-time assertion that `lib/design-tokens.ts` motion values stay in sync with `styles/tokens.css`.
- **Resolved in Phase 6:** micro-interactions + page transitions, WCAG keyboard/focus-order/reduced-motion pass, and 320px→4K + landscape cross-device QA are all done.
