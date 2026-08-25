# Heart Creations — Web App

A proper Next.js web app for heartscreations.shop — handmade Christian gifts,
crosses, clothing, shoes and custom orders.

## Tech Stack
- Next.js 16 (React 19) + TypeScript
- Tailwind CSS v4
- Cart lives in the browser (localStorage) — no database, no monthly fees
- Checkout via WhatsApp (no payment gateway fees)
- Deployed free on Vercel

## Live Preview
Dev server: http://localhost:4011

## Running locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Building for production
```bash
npm run build
npm run start
```

## Deploying to Vercel (FREE — $0/month)

The code is on GitHub: https://github.com/Destan1/heartscreations-web

1. Go to vercel.com → Sign Up (free, use GitHub login — one click)
2. Click "Add New" → "Project"
3. Click "Import Git Repository" → select "Destan1/heartscreations-web"
4. Click "Deploy" — that's it. Vercel auto-detects Next.js.
5. You get a free URL like heartscreations-web.vercel.app

## Connecting heartscreations.shop (GoDaddy domain)
1. Vercel dashboard → your project → Settings → Domains → Add Domain
2. Enter heartscreations.shop
3. Vercel gives you DNS records to add in GoDaddy:
   - Go to GoDaddy → DNS Management for heartscreations.shop
   - Add an A record: @ → 76.76.21.21 (Vercel's IP)
   - Add a CNAME: www → cname.vercel-dns.com
4. SSL is automatic and free (Let's Encrypt via Vercel)
5. Wait 10-30 min for DNS to propagate. Done.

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
