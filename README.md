# WeJAG Technologies Official Website

**BUILD. INNOVATE. GROW.**

Official web application for **WeJAG Technologies**, built with React, Vite, Tailwind CSS, React Router, GSAP, Framer Motion, Three.js / React Three Fiber, and a Vercel Serverless Function (`api/contact.js`) powered by Nodemailer.

---

## Asset Locations

- **Intro Video (MP4):** `public/videos/wejag-logo-reveal.mp4` (and optional WebM at `public/videos/wejag-logo-reveal.webm`)
- **Official Logo Image:** Place the official transparent PNG/SVG logo at `public/assets/wejag-logo.png` (used in Navbar, Footer, and favicon). Until provided, a clean typographic placeholder is displayed.

---

## Local Development

```bash
npm install
npm run dev
```

For full-stack local testing including `/api/contact`, use the Vercel CLI:

```bash
vercel dev
```

---

## SMTP Environment Variables (Contact Form)

Create a `.env.local` file (never commit `.env` or secrets) or configure these in Vercel Project Settings:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=your-smtp-username@example.com
SMTP_PASS=your-smtp-app-password
CONTACT_RECEIVER_EMAIL=contact@wejag.com
CONTACT_SENDER_EMAIL=noreply@wejag.com
```

---

## Build & Lint

```bash
npm run lint
npm run build
```

---

## Vercel Deployment (Preview First)

1. Push repository to GitHub (ensure `.env*` is ignored).
2. Import project in Vercel or run `vercel` for a preview deployment.
3. Add all SMTP environment variables in Vercel Project Settings → Environment Variables.
4. Test the preview URL thoroughly before assigning `https://wejag.com`.
