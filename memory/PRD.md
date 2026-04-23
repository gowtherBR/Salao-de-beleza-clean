# Stúdio Alan Nicolau — Landing Page

## Original Problem Statement
High-converting landing page for beauty salon "Stúdio Alan Nicolau hairstyle e makeup" in Pouso Alegre, MG.
Premium feminine aesthetic (nude/black/white/gold), serif+sans typography, WhatsApp-driven conversion.
PT-BR only. No backend leads (WhatsApp only).

## Architecture
- Single-page React site (no backend API of its own — default FastAPI/Mongo template untouched).
- Components in `/app/frontend/src/components/site/`.
- Data in `/app/frontend/src/data/salon.js`.
- Fonts: Cormorant Garamond (display) + Outfit (body).
- Motion: framer-motion scroll reveals.

## User Persona
Women 20-55 in Pouso Alegre region seeking premium hair/makeup/bridal services.

## Core Requirements (Static)
- Hero with headline, subheadline, WhatsApp CTA
- About (4.9 rating, 3 pillars)
- Services grid (8 services)
- Social proof / testimonials
- Gallery (editorial masonry)
- Dark conversion CTA
- Contact with embedded Google Map (grayscale)
- Footer with Instagram/Facebook/quick links
- Floating WhatsApp button

## Implemented (Dec 2025)
- Full landing page with 8 sections + navbar + footer + floating WA.
- WhatsApp links: +55 35 99922-2463
- Instagram: @studioalannicolau · Facebook: Alannicolau
- Embedded Google Maps w/ grayscale filter.
- Responsive (mobile-first), scroll animations, custom serif italic gold accents.

## Backlog
- P1: Before/after slider comparison widget
- P1: Team / professionals section with photos
- P1: FAQ / accordion
- P2: Blog / Dicas de beleza
- P2: Online booking widget (integrate with professional calendar)
- P2: Analytics (GA4 / Meta Pixel)
- P2: Multi-language (EN) toggle
