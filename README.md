# Cairns Boat Yard

Marketing site for [Cairns Boat Yard](https://www.cairnsboatyard.com.au) — a full-service marine facility in Cairns, Far North Queensland.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and shadcn/ui.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Create `.env.local` with the EmailJS credentials from the client's account — the contact form sends both the enquiry and an auto-reply from the browser:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_USER_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_CLIENT_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_USER_ID=
```

Without these the contact form renders but submissions fail.

## Structure

```
app/
  home/          landing page (/ redirects here)
  services/      service overview + /services/details
  gallery/       facility photo gallery
  contact/       contact form, FAQs, map
components/      shared UI; components/ui/ is shadcn
data/            all site copy and structured content
public/facility/ facility photos
```

**Editing copy:** site content lives in `data/` (`Contact.ts`, `Services.tsx`, `Facility.ts`, `FAQs.ts`, `Reviews.ts`), not inline in components.

**Theme:** colour tokens are defined in `app/globals.css` under `@theme inline`.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | dev server (Turbopack) |
| `npm run build` | production build |
| `npm run start` | serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Images

`public/` is kept lean by `scripts/optimize-images.mjs` (sharp). After adding photos:

```bash
node scripts/optimize-images.mjs --apply
```

It archives originals to the gitignored `_originals/` and prints a before/after table. Always give `next/image` a `sizes`.
