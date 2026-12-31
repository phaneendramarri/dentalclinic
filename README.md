# Polu Dental Implant Clinic — Website

A modern, responsive **React + TypeScript + Vite** website for **Polu Dental Implant Clinic**, built with **Tailwind CSS v4** and **shadcn/ui** components, themed entirely with the clinic's logo colours and Dr. Polu Amadan Mohan Reddy's curriculum vitae.

## Highlights

- **shadcn/ui components** (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Label`, `Select`, `Dialog`) built on Radix UI primitives and Tailwind CSS, living in `src/components/ui/`.
- **Theme preserved**: UI tokens in `src/styles/tailwind.css` map directly to the brand variables in `src/styles/variables.css` — deep teal `#01384C`, highlight teal `#058A9D`, gold `#DEA943`, Cormorant Garamond + Plus Jakarta Sans. Change the variables once to rebrand the entire site.
- **Strict TypeScript** with typed data models, props, API responses and environment variables.
- **CV-backed doctor profile**: qualifications, education, postgraduate residency, clinical exposure, research thesis, awards, registration and professional membership.
- Treatment cards clearly distinguish CV-documented clinical exposure from editable suggested services.
- Honest placeholder disclosures for illustrative imagery and sample testimonials.
- Appointment enquiry form with frontend validation and a typed service layer ready for a future API.
- Sticky responsive navigation, accessible dialogs and reduced-motion support.
- **Signature motion system**: kinetic masked headline reveal, precision-line SVG artwork and floating gold sparkles echoing the logo, pointer-following ambient light, magnetic buttons with light sheen, 3D hero tilt, parallax imagery, curtain clip-path reveals, navbar scroll-progress hairline, animated CV-grounded counters, editorial keyword ribbon, and pointer-tracked card spotlights. All effects are GPU-friendly and respect `prefers-reduced-motion` and touch devices.

## Project Setup

Requirements: **Node.js 18+** and npm.

### Installation

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

### Type checking

```bash
npm run typecheck
```

### Production build

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b` before `vite build`, so type errors fail the build.

### Deploy to GitHub Pages from the `gh-pages` branch

No deploy script or extra package is needed — the built site lives directly on a `gh-pages` branch.

1. Build with the correct base path:
   - Custom domain or `<owner>.github.io` repo:
     ```bash
     npm run build
     ```
   - Project site at `https://<owner>.github.io/<repo>/`:
     ```bash
     VITE_BASE=/<repo>/ npm run build   # Windows PowerShell: $env:VITE_BASE='/<repo>/'; npm run build
     ```
   - Future backend: set `VITE_API_BASE_URL` at build time too (Vite bakes env vars into the bundle).
2. Copy `dist/index.html` to `dist/404.html` so React Router routes work on direct refresh.
3. Replace the `gh-pages` branch contents with `dist`:
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   # copy the contents of dist/ into the repo root, then:
   git add -A
   git commit -m "Deploy site to GitHub Pages"
   git checkout main
   ```
4. Push both branches: `git push origin main gh-pages`.
5. In GitHub repo settings: **Pages → Build and deployment → Source: Deploy from a branch**, choose `gh-pages` / `/ (root)`, and save.

## Folder Structure

```text
.
├── index.html                     # SEO metadata, Google Fonts, favicon
├── .env.example                   # VITE_API_BASE_URL template
├── vite.config.ts                 # React, Tailwind v4 and @ alias
├── tsconfig*.json                 # Strict TypeScript configuration
├── public/
│   └── favicon.png                # Cropped clinic emblem
└── src/
    ├── main.tsx                   # React entry point
    ├── App.tsx                    # Router and layout shell
    ├── vite-env.d.ts              # ImportMetaEnv typing
    ├── types/index.ts             # Shared TypeScript interfaces
    ├── lib/utils.ts               # cn() class-name helper
    ├── assets/
    │   ├── logo/                  # Transparent logo (webp + source png)
    │   └── images/                # Local, optimized illustrative stock images
    ├── hooks/                     # Scroll progress, parallax, in-view, spotlight, reduced motion
    ├── styles/
    │   ├── variables.css          # Centralized brand colors, fonts, spacing, radii
    │   ├── motion.css             # Keyframes and interaction utilities
    │   └── tailwind.css           # Tailwind v4 + shadcn theme tokens + base styles
    ├── components/
    │   ├── ui/                    # shadcn/ui components styled for this brand
    │   │   ├── button.tsx
    │   │   ├── card.tsx
    │   │   ├── badge.tsx
    │   │   ├── input.tsx
    │   │   ├── textarea.tsx
    │   │   ├── label.tsx
    │   │   ├── select.tsx
    │   │   └── dialog.tsx
    │   ├── Container.tsx
    │   ├── Eyebrow.tsx
    │   ├── MagneticButton.tsx     # shadcn Button + magnetic pull & sheen
    │   ├── PointerSpotlight.tsx   # Ambient pointer-following light
    │   ├── PrecisionArcs.tsx      # Animated logo-inspired line art
    │   ├── CredentialOrbit.tsx    # Slow orbital ring for doctor portrait
    │   ├── Sparkles.tsx
    │   ├── KineticRibbon.tsx
    │   ├── AnimatedCounter.tsx
    │   ├── SpotlightCard.tsx
    │   ├── DisclosureNote.tsx
    │   ├── SectionHeading.tsx
    │   ├── Reveal.tsx
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── ServiceCard.tsx
    │   ├── DoctorProfile.tsx
    │   ├── TestimonialCard.tsx
    │   ├── AppointmentForm.tsx
    │   ├── PageHeader.tsx
    │   ├── ScrollToTop.tsx
    │   └── sections/              # Composable page sections
    ├── data/
    │   ├── clinic.ts              # Clinic name, contact details, location
    │   ├── doctor.ts              # CV-derived structured doctor profile
    │   ├── navigation.ts          # Navigation links
    │   ├── services.ts            # Clinical focus areas / editable services
    │   ├── gallery.ts             # Illustrative gallery items
    │   └── testimonials.ts        # Clearly marked sample placeholders
    ├── services/
    │   └── appointmentService.ts  # Validation, API interface, WhatsApp/email fallback
    └── pages/
        ├── Home.tsx
        ├── About.tsx
        ├── Doctor.tsx
        ├── Treatments.tsx
        ├── Gallery.tsx
        ├── Contact.tsx
        └── NotFound.tsx
```

## Changing Branding Colours

All colours are defined once in **`src/styles/variables.css`**. `src/styles/tailwind.css` maps Tailwind and shadcn semantic tokens (`--color-primary`, `--color-accent`, `--color-ring`, `--color-background`, etc.) to those variables, so updating the base values rebrands both custom styling and every shadcn component.

```css
--color-teal-800: #01384c; /* Primary deep teal from logo */
--color-teal-500: #058a9d; /* Bright teal highlight from logo */
--color-gold-500: #dea943; /* Primary gold from logo */
```

The optimized transparent logo lives at `src/assets/logo/polu-logo.webp` (with `polu-logo.png` retained as the full-resolution source) and the emblem favicon at `public/favicon.png`.

## Using shadcn/ui Components

The `src/components/ui/` files follow shadcn/ui conventions (Radix primitives + CVA variants + `cn()`). Import them with the `@/` alias:

```tsx
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';

<Button asChild variant="gold" size="lg">
  <Link to="/#appointment">Book an Appointment</Link>
</Button>
```

Available button variants: `default` (teal), `gold`, `outline`, `outlineLight`, `ghost`, `link`. Additional shadcn components can be added into `src/components/ui/` and themed using the tokens in `src/styles/tailwind.css`.

## Updating Doctor and Clinic Information

- **Doctor details** (qualifications, experience, education, awards, thesis, clinical exposure): edit `src/data/doctor.ts`. Every field comes from the doctor's supplied curriculum vitae.
- **Clinic details** (address, phone, email, hours, social links, maps URL): edit `src/data/clinic.ts`.
- **Treatments / clinical focus areas**: edit `src/data/services.ts`.
- **Gallery images**: replace files in `src/assets/images/` and update captions in `src/data/gallery.ts`.
- **Patient reviews**: replace the sample entries in `src/data/testimonials.ts` with verified, permissioned feedback and remove `testimonialsDisclosure`.

### Content accuracy notes

- The doctor's CV lists a personal residential address; the website publishes only **Kadapa, Andhra Pradesh, India** until the clinic confirms its street address and working hours.
- Phone (`+91 9490779759`) and email (`madan.polu@gmail.com`) are taken from the CV — verify that the clinic wishes to publish them as public contact details.
- All gallery images are illustrative stock photography and are labelled as such. The doctor portrait is a clearly labelled placeholder; replace it with an authorized photograph when available.

## Connecting a Backend API Later

No backend is included. The frontend is already structured for one:

1. Copy `.env.example` to `.env` and set:

   ```env
   VITE_API_BASE_URL=https://your-api.example.com
   ```

2. Implement `POST /appointments` on your backend (for example Node.js/Express + MongoDB) accepting the JSON payload produced by `normalizePayload()` in `src/services/appointmentService.ts`:

   ```json
   {
     "patientName": "…",
     "phone": "…",
     "email": "…",
     "preferredDate": "YYYY-MM-DD",
     "preferredTime": "HH:mm",
     "service": "…",
     "message": "…",
     "submittedAt": "ISO timestamp",
     "clinic": "Polu Dental Implant Clinic"
   }
   ```

3. Return a `2xx` response on success. `submitAppointmentRequest()` handles validation, network errors and non-OK responses; the UI displays the appropriate feedback.

When `VITE_API_BASE_URL` is **not** set, the form clearly states that the enquiry has been prepared but **not sent**, and offers prefilled WhatsApp and email links using the real contact details in `src/data/clinic.ts`. It never claims an appointment has been booked.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run build` | Type check and build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
