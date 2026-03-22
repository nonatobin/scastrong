# SCA Strong — Deployment SOP

## Goal
Deploy scastrong.com as a static Next.js site with domain consolidation.

## Platform
- **Host:** Vercel
- **Framework:** Next.js 16.2.1
- **Build:** Static generation (all pages prerendered)

## Domains
| Domain | Purpose | Action |
|--------|---------|--------|
| scastrong.com | Primary | Vercel production domain |
| nonatobin.com | Redirect | 301 → scastrong.com (via proxy.ts) |
| nona4scaboard.com | Redirect | 301 → scastrong.com (via proxy.ts) |

## Deployment Steps
1. Push code to GitHub main branch
2. Connect GitHub repo to Vercel
3. Vercel auto-detects Next.js, builds with Turbopack
4. Add custom domains in Vercel dashboard
5. Vercel provisions SSL certificates automatically
6. Verify all 3 domains resolve correctly

## Post-Deploy Verification
- [ ] Homepage loads at scastrong.com
- [ ] nonatobin.com redirects to scastrong.com
- [ ] nona4scaboard.com redirects to scastrong.com
- [ ] All 16 pages load without errors
- [ ] QR code image renders on /million-dollar-offer
- [ ] Search dialog (Cmd+K) works
- [ ] Countdown timer shows correct remaining time
- [ ] Contact form opens email client
- [ ] sitemap.xml accessible at /sitemap.xml
- [ ] robots.txt accessible at /robots.txt

## Edge Cases
- Proxy only runs on server (not during static export)
- Domain redirects require Vercel to recognize all domains
- If deploying elsewhere, configure DNS-level redirects instead
