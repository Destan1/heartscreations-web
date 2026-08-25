# Heart Creations — Web App

A proper Next.js web app for heartscreations.shop — handmade Christian gifts,
crosses, clothing, shoes and custom orders.

## Tech Stack
- Next.js 16 (React 19) + TypeScript
- Tailwind CSS v4
- Cart lives in the browser (localStorage) — no database, no monthly fees
- Checkout via WhatsApp (no payment gateway fees)
- Deployed free on GitHub Pages

## LIVE SITE
https://destan1.github.io/heartscreations-web/

## Running locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## How deployment works
The site is deployed on GitHub Pages (free). When you push to the master
branch, GitHub Actions automatically builds and deploys the site.

- Repo: https://github.com/Destan1/heartscreations-web
- Live: https://destan1.github.io/heartscreations-web/

## Connecting heartscreations.shop (GoDaddy domain)
1. Go to the GitHub repo → Settings → Pages → Custom domain
2. Enter heartscreations.shop and click Save
3. In GoDaddy, go to DNS Management for heartscreations.shop and add:
   - A record: @ (host) → 185.199.108.153 (GitHub Pages IP)
   - A record: @ → 185.199.109.153
   - A record: @ → 185.199.110.153
   - A record: @ → 185.199.111.153
   - CNAME: www (host) → destan1.github.io (value)
4. Back in GitHub Pages settings, check "Enforce HTTPS" (free SSL)
5. Wait 10-30 min for DNS to propagate. heartscreations.shop will be live.

## Editing products (no code skills needed)
Open src/lib/products.ts. Each product is one block:
```
{
  id: "carved-cross",
  name: "Carved Wooden Cross",
  category: "Crosses",
  price: 285,
  badge: "Bestseller",
  image: "/images/cross.jpg",
  description: "Hand-carved from local wood..."
}
```
- Change the price, name or description — done.
- To add a product: copy a block, paste, change details.
- Put a new photo in public/images/ and set image: "/images/yourphoto.jpg".
- Categories build themselves — any new category auto-appears in the filter bar.

## Swapping in real product photos
Replace the .jpg files in public/images/ with real photos (same filename = no
code edits). Photos from her phone work fine — just rename them and upload.
Keep photos under ~500KB for fast loading.

## WhatsApp checkout
The number is set in src/lib/products.ts (WHATSAPP_NUMBER = "27737603715").
Checkout sends the full itemized cart to her WhatsApp — she confirms delivery
and payment personally. No payment gateway fees, no monthly SaaS costs.

## Total monthly cost: $0
- Vercel free tier: $0 (100GB bandwidth, unlimited deployments)
- WhatsApp: free (she uses her existing number)
- Domain: already paid on GoDaddy
- No database, no server, no payment gateway
