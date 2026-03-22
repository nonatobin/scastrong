# SCA Strong — Project Map (Source of Truth)

## Project Identity
- **Name:** SCA Strong (scastrong.com)
- **Type:** Next.js 16 campaign website + evidence archive
- **Owner:** Nona Tobin (nonatobin@gmail.com)
- **Purpose:** 2026 SCA Board election campaign + wrongful foreclosure evidence

## Status: PRODUCTION READY
- Build: Clean (Next.js 16.2.1 Turbopack)
- Pages: 16 routes + sitemap.xml
- Proxy: Domain consolidation (nonatobin.com, nona4scaboard.com → scastrong.com)
- SEO: Sitemap, robots.txt, OpenGraph metadata on all pages

## Key Dates
- **March 22, 2026:** Ballots mailed to homeowners
- **April 29, 2026 4:00 PM PT:** Voting deadline (countdown timer on site)

## Data Schema

### Site Pages (Input → Output)
```json
{
  "pages": [
    {"route": "/", "type": "landing", "status": "complete"},
    {"route": "/vote", "type": "campaign", "status": "complete"},
    {"route": "/million-dollar-offer", "type": "campaign", "status": "complete"},
    {"route": "/fitness", "type": "proposal", "status": "complete"},
    {"route": "/transparency", "type": "proposal", "status": "complete"},
    {"route": "/mediation", "type": "proposal", "status": "complete"},
    {"route": "/evidence", "type": "evidence-hub", "status": "complete"},
    {"route": "/evidence/board", "type": "evidence", "status": "complete"},
    {"route": "/evidence/board-never-approved-sale", "type": "evidence-core", "status": "complete"},
    {"route": "/evidence/management", "type": "evidence", "status": "complete"},
    {"route": "/evidence/attorney", "type": "evidence", "status": "complete"},
    {"route": "/evidence/timeline", "type": "evidence", "status": "complete"},
    {"route": "/sca-yahoo", "type": "vision", "status": "complete"},
    {"route": "/about", "type": "bio", "status": "complete"},
    {"route": "/contact", "type": "form", "status": "complete"}
  ]
}
```

### Delivery Payload
- **Primary:** Static site deployed to Vercel (scastrong.com)
- **Secondary:** Print materials (QR codes link back to /evidence)
- **Tertiary:** Searchable evidence archive (SearchDialog component)

## Architecture Decisions
- Static generation (all pages prerendered at build time)
- Client-side search via SearchDialog (no backend needed)
- mailto: contact form (no external form service dependency)
- Domain redirect via Next.js proxy (not DNS-level)
- QR codes generated as SVG + PNG for web and print

## Context Handoff
- **2026-03-21:** All 16 pages built and verified. QR code generated. Middleware migrated to proxy. Sitemap and robots.txt added. Contact form switched from broken Formspree placeholder to working mailto:. Build passes clean. Ready for Vercel deployment.

## Next Steps
1. Deploy to Vercel (connect GitHub repo, configure domains)
2. Set up DNS for scastrong.com, nonatobin.com, nona4scaboard.com
3. Verify PDF at /docs/ exists on deployed server
4. Test domain redirects in production
5. Submit sitemap to Google Search Console
