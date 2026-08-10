# Operation Air Ministry

Production-ready multi-page website for Operation Air Ministry — a nonprofit ministry helping qualifying seniors on fixed incomes in Liberty County receive working air-conditioning units.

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
| `/contact` | Contact |

## Configuration

Editable content lives in `src/data/`:

- `config.ts` — organization details, pending links, SEO defaults, form endpoint
- `navigation.ts` — primary/footer nav
- `eligibility.ts` — qualification criteria
- `steps.ts` — process steps, values, timeline
- `testimonials.ts` — permissioned stories (empty until supplied)

### Pending client items

Update these in `src/data/config.ts` when verified:

- Donation URL
- Social URLs
- Physical address
- Form endpoint (Formspree, Netlify Forms, etc.)
- Canonical site URL (`seoDefaults.canonicalBase`)
- Approved photography
- Real testimonials (add to `testimonials.ts` with `permissionConfirmed: true`)

Until a form endpoint is set, contact submissions open a mailto draft so messages are never silently discarded.

## Accessibility

- Large body text (17px mobile / 18px desktop)
- Skip-to-content link
- Keyboard navigation and focus styles
- `prefers-reduced-motion` support (static intro, no haze/parallax, short fades)
- Session-aware intro (does not auto-replay on internal navigation)
- Replay Intro available in the footer
