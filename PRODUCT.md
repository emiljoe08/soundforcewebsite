# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Daily-driver vehicle owners** in and around Kottayam, Kerala looking for clearer OEM-fit audio, Apple CarPlay / Android Auto head units, road-noise damping, and reliable installation without cutting factory wiring.
- **Car audio & SPL enthusiasts** seeking custom-fabricated subwoofer enclosures, multi-amplifier systems, and precision DSP tuning for showpiece or high-output builds.

## Product Purpose

`soundforceaudios.com` is the customer-facing web presence and appointment booking channel for **SoundForce Audios** (Kottayam, Kerala). Success means visitors understand the shop's craft and tier options quickly, trust the installation quality, and book an installation slot or contact the workshop directly.

## Positioning

SoundForce Audios combines four capabilities under one workshop roof in Kottayam:
1. Clean OEM-integrated installs with precision DSP tuning.
2. Custom subwoofer enclosures and bespoke fabrication.
3. Full-cabin acoustic damping and road-noise soundproofing.
4. Authorized multi-brand hardware with installation warranty.

## Operating Context

- **Public customer flow:** 4 routes — Home (`/`), Services (`/services`), Booking (`/booking`), and Contact (`/contact`).
- **Workshop hours:** Monday–Friday 10:00 AM – 8:00 PM; Saturday 10:00 AM – 6:00 PM; Sunday Closed (appointment slots blocked on Sundays in the booking calendar).
- **Direct channels:** Phone (`+91 79070 77063`), email (`hello@soundforceaudios.com`), and Google Maps directions (`Kottayam, Kerala`).
- **Hosting:** Static SPA built with Vite + React 19 and deployed on Cloudflare Pages (`https://soundforceaudios.com`).

## Capabilities and Constraints

- **Redesign scope:** All 4 public pages (`HomePage`, `ServicesPage`, `BookingPage`, `ContactPage`). Existing staff portal files (`PortalLogin.jsx`, `soundforce-portal.jsx`, `ProtectedRoute.jsx`, `supabaseClient.js`) remain in the repository untouched unless explicitly requested.
- **Service catalog:** 5 core categories with Basic / Premium / Custom tiers priced in Indian Rupees (₹3,999 to ₹24,999+): Speaker Upgrades, Subwoofer Builds, Amplifiers, Head Units, and Soundproofing & Damping.
- **Booking & contact forms:** Currently frontend-only flows (4-step booking wizard and quick message form) without live backend persistence wired into the public routes.
- **Technical stack:** React 19, React Router 7, Vite 8, GSAP, Three.js, Tailwind CSS v4 + component CSS.

## Brand Commitments

- **Name:** SoundForce Audios
- **Location:** Kottayam, Kerala
- **Social:** Instagram (`https://www.instagram.com/soundforce_audios/`)
- **Existing brand assets:** `public/logo.png`, `public/logoSEMBER.svg`, `public/logo-mark.jpg`, `public/LOGO ANIMATION.mp4`.

## Evidence on Hand

- **Installation & audio imagery:** `public/hero-bg.png`, `public/gallery-1.png` through `public/gallery-5.png`, `public/subwoofer.jpg`.
- **Unverified / placeholder copy to treat with caution:** Existing hardcoded stats (e.g., build counts, star ratings) and customer testimonials in the current `HomePage.jsx` should not be expanded or presented as newly verified claims without user confirmation.

## Product Principles

1. **Earn trust through craft clarity:** Show real installation capability, transparent ₹ tier starting prices, and workshop warranty/brand backing upfront.
2. **Serve both commuters and enthusiasts equally:** Make OEM-clean upgrades and custom SPL fabrication equally legible without alienating either buyer.
3. **Keep booking frictionless:** Guide visitors from service discovery to a confirmed slot or direct call/map action in minimal steps.
4. **Preserve operational truth:** Keep Kottayam location, workshop hours, Sunday closures, and contact details accurate across every page.
