# Operation Air Ministry

Production-ready multi-page website for Operation Air Ministry — a nonprofit ministry helping qualifying seniors on fixed incomes in Liberty County and Baytown, Texas receive working air-conditioning units.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4 + custom design system
- Framer Motion

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Routes

| Path | Page |
|------|------|
| `/` | Cinematic intro |
| `/home` | Home |
| `/about` | About Us |
| `/services` | How We Help |
| `/testimonials` | Stories of Relief |
| `/donate` | Donate (PayPal) |
| `/contact` | Contact |

## Configuration

Editable content lives in `src/data/`:

- `config.ts` — organization details, pending links, SEO defaults, form endpoint
- `navigation.ts` — primary/footer nav
- `eligibility.ts` — qualification criteria
- `steps.ts` — process steps, values, timeline
- `testimonials.ts` — permissioned stories (empty until supplied)

### Contact form email (AOL SMTP)

Submissions from `/contact` are sent to **hlove1957@aol.com** via AOL SMTP.

Set these in `.env.local` (see `.env.example`):

| Variable | Value |
|----------|-------|
| `SMTP_HOST` | `smtp.aol.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | `hlove1957@aol.com` |
| `SMTP_PASS` | AOL app password (not your regular login password) |
| `SMTP_FROM` | `hlove1957@aol.com` |
| `SMTP_TO` | `hlove1957@aol.com` |

Restart the dev server after changing env values. On production hosting (Vercel, etc.), add the same variables in the project settings — never commit `.env.local`.

### PayPal donations

The `/donate` page uses PayPal’s hosted donation flow (no server or database).
Copy `.env.example` to `.env.local` and set **one** of:

| Env variable | Where to get it |
|--------------|-----------------|
| `NEXT_PUBLIC_PAYPAL_HOSTED_BUTTON_ID` (recommended) | PayPal → Donations button → copy `hosted_button_id` |
| `NEXT_PUBLIC_PAYPAL_BUSINESS_EMAIL` | PayPal account email that receives donations |
| `NEXT_PUBLIC_PAYPAL_ME_HANDLE` | PayPal.Me handle only, e.g. `operationairministry` |

Until one is set, `/donate` shows phone and email giving instructions instead of a non-functional button.

Tax-deductible language is omitted until 501(c)(3) status is verified.

### Pending client items

- PayPal env value (above)
- Social URLs, physical address
- Form endpoint in `src/data/config.ts`
- Canonical site URL (`seoDefaults.canonicalBase`)
- Approved photography
- Real testimonials in `testimonials.ts`

## Accessibility

- Large body text (17px mobile / 18px desktop)
- Skip-to-content link
- Keyboard navigation and focus styles
- `prefers-reduced-motion` support (static intro, no haze/parallax, short fades)
- Session-aware intro (does not auto-replay on internal navigation)
- Replay Intro available in the footer
