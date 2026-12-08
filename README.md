# Hotel Pashupati website

Next.js 16 site for Hotel Pashupati, Mahendra Highway, Chandrapur, Rautahat. Bookings, table/hall enquiries
and online food orders go to the Hotel Pashupati POS (Express + MySQL), where staff see them live under **Website**.

## Run
```bash
npm install
cp .env.example .env.local   # fill POS_API_URL and WEBSITE_API_KEY
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```
Without the POS variables the site still works; forms fall back to WhatsApp/phone.

## Where things live
- `src/content/site.ts`: every business fact (address, phones, rooms, prices, FAQ, owner). Edit here, not in pages.
- `src/content/menu.ts` + `src/assets/menu-data.json`: public menu (items priced 0 and tobacco are hidden).
- `src/content/blog.ts`: travel guides.
- `src/lib/schema.ts`: JSON-LD (Hotel, Restaurant, EventVenue, Person, FAQ, Menu, Reviews).
- `src/app/api/requests/route.ts`: form endpoint, validates and prices orders server-side, forwards to the POS.
- SEO files: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`, OG images; old `*.html` URLs 301 to new routes (`next.config.ts`).

## Deploy (Vercel)
1. Import this repo in Vercel (framework: Next.js). Set env vars from `.env.example`.
2. Add domain `hotelpashupati.com.np` (+ `www`) in Vercel and point DNS as Vercel shows. Then turn off GitHub Pages and delete `CNAME`.
3. POS backend: deploy `POS system/backend` (Node 20+) next to a hosted MySQL, run `npm run db:push`, set the same `WEBSITE_API_KEY`.
4. Submit `https://hotelpashupati.com.np/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

Website by [Rijan Bhattarai](https://rijanbhattarai.com.np).
