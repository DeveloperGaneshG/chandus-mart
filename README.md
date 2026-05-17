# Chandu's Mart — Premium Grocery Website

A cinematic, mobile-responsive landing page for **Chandu's Mart**, a 27-year-old neighbourhood supermarket on Sugar Factory Road, Balarampuram, Hanuman Junction (Krishna district, Andhra Pradesh).

Built with React 18 (inline JSX via Babel), Tailwind CSS (CDN), and Framer Motion. Pure static — no build step required.

## What's inside

- Cinematic loading curtain
- Sticky glass navbar with AI-styled search + mobile drawer
- Hero with floating 3D grocery SVGs (mango, coconut, drumstick, curry leaves, chili…)
- 8 animated category cards (Koora & Pandlu, Paalu & Pappu, Pantry Staples, etc.)
- **Local Treasures** — a real CSS 3D rotating turntable of Andhra specialties
- Sourcing map centred on Hanuman Junction with pins to Nuzvid, Vijayawada, Eluru, Guntur, etc.
- 20 products with filterable grid, add-to-cart fly animation, cart sidebar
- Offers section with live flash-sale countdown + festival cards (Sankranti pongal & ariselu bundle)
- Why-us, mobile-app section with 3D phone mockup, testimonials carousel, premium footer

## Run locally

Just open `index.html` in a browser. No build step.

```bash
# Or serve with any static server
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to Vercel — quickest path

### Option A — Drag & drop (no GitHub required)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Drag the **entire project folder** onto the page
3. Vercel detects it as static → click **Deploy**
4. Done — you get a `*.vercel.app` URL in seconds

### Option B — GitHub → Vercel

1. Create a new repo on [github.com/new](https://github.com/new) (e.g. `chandus-mart`)
2. Upload these files using "Add file → Upload files" on the empty repo page (drag the entire folder in)
3. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → pick your repo
4. Framework preset: **Other** (static) → click **Deploy**

### Option C — Vercel CLI

```bash
npm i -g vercel
cd path/to/this/project
vercel
```

Follow the prompts. Production deploy: `vercel --prod`.

## Custom domain

After deploying:
1. Open your project on the Vercel dashboard
2. Settings → Domains → add `chandusmart.com` (or whatever you own)
3. Point your domain's nameservers to Vercel's (instructions provided in the dashboard)

## File structure

```
index.html             Shell + Tailwind config + script loading order
src/
  grocery-svg.jsx      All SVG illustrations (mango, coconut, drumstick…)
  ui.jsx               Primitives — Btn, Tilt, Reveal, Marquee, etc.
  loader.jsx           Cinematic peel-open loading curtain
  nav.jsx              Sticky navbar + mobile drawer
  hero.jsx             Hero section
  categories.jsx       8 aisle cards
  local.jsx            3D rotating treasures + sourcing map
  products.jsx         20-item product grid with filters
  offers.jsx           Flash sale + festival cards + offer marquee
  why.jsx              Why-us feature cards + stats strip
  app-promo.jsx        App download with 3D phone mockup
  testimonials.jsx     Carousel
  footer.jsx           Newsletter + columns + tagline marquee
  cart.jsx             Slide-in cart sidebar + floating action buttons
  app.jsx              Root — composes everything
```

## License

Private — for Chandu's Mart, Hanuman Junction.
