# GKPulseGrid — Project Context

## What we're building
Premium marketing website for GKPulseGrid — a Canadian security + network solutions company (owner: Manish). Services: CCTV/security cameras, alarm & access control, structured networking + IT, business communications (VoIP), and web + AI chatbot development.

## Non-negotiables
- Next.js (latest stable), App Router, TypeScript strict, Tailwind CSS v4.
- PREMIUM, out-of-the-box design. Must clearly beat competitor dccommunications.ca on every axis. Never look templated, cluttered, or AI-generated.
- Flawlessly responsive: 320px to 4K, phone/tablet/laptop/desktop, portrait + landscape. Nothing breaks, overflows, hangs, or janks.
- Buttery smooth: 60fps animations, zero layout shift (CLS ~0), no hydration errors.
- Supports **dark + light themes (default dark)** via next-themes; the "network grid" aesthetic holds in both (see Design direction).
- Do NOT copy soo-solutions' layout, colour system, or branding — GKPulseGrid keeps its own identity. The ONE sanctioned exception: the interactive 3D camera *technique* (my own work) was adapted and fully re-skinned to our tokens + made theme-aware (see `ANALYSIS.md`).

## Design direction
- Theme: premium "signal / connected grid," dark by default (deep charcoal-navy canvas, electric cyan→violet "pulse" accent, animated grid + glowing nodes) with a re-tuned — not inverted — light theme (cool near-white canvas, white cards, deeper accent, faint grid). Both are WCAG AA. Tokens live in `styles/tokens.css` (dark defaults) + a `.light` override block in `styles/globals.css`.
- Motion: purposeful, elegant micro-interactions everywhere. Tasteful 2D + 3D (network node field). Never gratuitous.
- Layout: generous whitespace, strong type hierarchy, clean sections. Clarity first, wow second — always both.

## Engineering standards
- Clean Code + SOLID. Small single-responsibility components. Feature-based folders. No God components.
- Reusable design-system primitives; never copy-paste styles.
- Accessibility: WCAG AA, keyboard nav, visible focus, prefers-reduced-motion respected.
- Performance: Lighthouse 95+ across the board. Lazy-load 3D/heavy libs. Optimize images with next/image.
- Fully type-safe. Zod for runtime validation. No `any`.

## Skills & workflow
- Invoke the `nexgen-frontend` skill for all UI/component work.
- Plan before coding. For large phases, use subagents to parallelize independent work.
- Self-verify visually in a browser at mobile + tablet + desktop widths before declaring a phase done.

## Contact / lead routing
- Contact email: support@gkpulsegrid.com (GoDaddy).
- Every contact-form submission must (1) email support@gkpulsegrid.com and (2) send a WhatsApp notification to the business number. Plus a floating "Chat on WhatsApp" button for direct contact.

## Progress tracking
- PROGRESS.md is the single source of truth. After EVERY phase: mark completed items done, list what's pending, note decisions/TODOs. Read it at the start of every session.
