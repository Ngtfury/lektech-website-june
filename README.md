# LekTech — Cinematic Storytelling Website

A premium, scroll-based, storytelling website for **LekTech** — an IT services company and EdTech platform. Built to feel like an interactive product experience, not a corporate brochure.

## ✨ Features

- **Single-page cinematic scroll story** covering Hero → Problem → Solution (brand reveal) → Ecosystem → Education → Internship → Development → Research → Design → About → Contact → Final CTA.
- **Dedicated `/internship` page** with tier comparison, domains, benefits, and application form.
- Dark charcoal/black base with glowing **blue · purple · orange** gradients.
- Glassmorphism UI, animated particle canvas, parallax, magnetic buttons, micro-interactions.
- Framer Motion scroll animations + hover/reveal transitions.
- Fully responsive, production-ready Next.js (App Router) + Tailwind.

## 🧱 Stack

- **Next.js 14** (App Router, JS)
- **Tailwind CSS**
- **Framer Motion**
- **GSAP** (available for custom scroll logic)
- **Lucide React** icons

## 🚀 Getting Started

```bash
npm install
cp .env.example .env.local   # optional — fill in keys you have
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> All API keys are **optional**. The app degrades gracefully:
> - No `OPENAI_API_KEY` → LekBot uses a smart rule-based brain.
> - No `RAZORPAY_*` keys → marketplace runs in demo mode (simulated checkout).
> - No `RESEND_API_KEY` → confirmation emails are logged to the server console.

## 🔑 Environment

See `.env.example`. Drop a `.env.local` next to it with the keys you actually have. Reads:

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Powers the LekBot AI assistant (`/api/chat`) |
| `OPENAI_MODEL` | Defaults to `gpt-4o-mini` |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Server-side Razorpay order creation |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Client-side Razorpay checkout |
| `RESEND_API_KEY` | Sends confirmation emails via Resend |
| `EMAIL_FROM` | Sender address |

## 🗂️ Structure

```
app/
  layout.jsx           # fonts, <Navbar/>, <Footer/>
  page.jsx             # cinematic single-page story
  internship/page.jsx  # dedicated internship experience
  globals.css          # design tokens, glass, gradients
components/
  Navbar, Footer
  Hero, ProblemSection, SolutionSection, EcosystemSection,
  EducationSection, InternshipSection, DevelopmentSection,
  ResearchSection, DesignSection, AboutSection, ContactSection, FinalCTA
  ApplicationForm.jsx
  ui/
    MagneticButton.jsx
    GlowBackground.jsx
    Particles.jsx
    SectionHeading.jsx
```

## 🎨 Design Tokens

- Ink palette: `ink-950 / 900 / 800 / 700`
- Brand gradient: `from-brand-blue via-brand-purple to-brand-orange`
- Utilities: `.glass`, `.glass-strong`, `.btn-primary`, `.btn-ghost`, `.gradient-text`, `.card-border`, `.grid-bg`

## 🧩 Forms

`ApplicationForm` and the contact form are front-end demos. Hook them to your API/DB (e.g. an `app/api/apply/route.js` handler, Resend, Supabase, or Airtable) by replacing the `submit` handler.

## 📝 Notes

- Prices and stats are placeholders — update in `components/InternshipSection.jsx` and `app/internship/page.jsx`.
- WhatsApp / phone / email placeholders live in `components/ContactSection.jsx` and `components/Footer.jsx`.
