# SEO / Social / CIAAS (asset & licence) review — Innovation Engine

- **Role:** Social/SEO team + CIAAS (asset/licence)
- **Date:** 27 Dec 2026
- **Scope checked:** `index.html`, `public/` (empty), `src/App.tsx` (headings/landmarks/icons),
  `src/index.css` (font stacks), `package.json`, `metadata.json`, `vercel.json`, `README.md`, `PLAN.md`.
- **Not checked:** live deployment / live URL (none supplied to this review), Search Console,
  social-card rendering in WhatsApp/LinkedIn/X debuggers, trademark registers.
- **Rule applied throughout:** no fake stats, testimonials, ratings, logos or checkout claims.
  Pro/Team are waitlist-only until payments ship (per `PLAN.md` / `README.md`).
- **Placeholders:** `[PRODUCT_URL]` = the final deployed Innovation Engine URL. It must be filled
  in once, by the coordinator, before any snippet below is shipped. Do not substitute
  `https://fwxplus.com` for it unless the product actually lives there — that is the parent site.

---

## 1. SEO check — `index.html` / meta

### 1.1 What is present (keep)

| Item | Current value | Verdict |
|---|---|---|
| Doctype + `<html lang="en">` | present | ✅ Keep. `en` is right for a Ghana + UAE audience; do not force `en-GH` only. |
| Charset | `UTF-8`, first in `<head>` | ✅ |
| Viewport | `width=device-width, initial-scale=1.0` | ✅ |
| `<title>` | `Innovation Engine — FWXplus \| Kill weak ideas early. Validate before you build.` (79 chars) | ⚠️ Present but long — will truncate in search results. Shorten (§1.3). |
| Meta description | 203 chars, accurate, Ghana/UAE + six criteria + sprint + PLAN.md | ⚠️ Present but long — will truncate (~155–160 chars shown). Shorten (§1.3). |
| `og:title`, `og:description`, `og:type=website` | present | ⚠️ Partial Open Graph only — see missing list. OG description (74 chars) also drops the concrete offer (six criteria / sprint / free). |
| `theme-color` | `#0a0d0b` | ✅ Matches the ink background. |
| Favicon | inline `data:` SVG, gold "FX" letterform on ink | ⚠️ Works, but it is **not** the chosen Engine Core logo (§2.1). Replace when the vector lands; a `data:` URI also gives no `apple-touch-icon` / PWA sizes. |
| Font loading | `preconnect` to `fonts.googleapis.com` + `fonts.gstatic.com` (`crossorigin`), `display=swap` | ✅ Good practice. |
| Semantics in app | one rendered `<h1>` per view, `<header>/<main>/<footer>/<nav>` landmarks, `aria-label`s | ✅ Good. (Multiple `<h1>`s exist in source across views, but only one view renders at a time.) |
| Images | no `<img>`, no stock photos/video anywhere in `src/` | ✅ No alt-text or stock-licence exposure. |

### 1.2 What is missing (fix before public launch)

1. **Canonical URL** — absent. Without it, Vercel preview URLs / `www` vs apex / trailing-slash
   variants can split indexing.
2. **`og:url`, `og:image`, `og:image:alt`, `og:site_name`, `og:locale`** — absent. This is the
   big one for this product: WhatsApp is a primary Ghana/UAE channel, and a link shared with no
   `og:image` renders as a bare text link. Needs a real 1200×630 card built from the Engine Core
   vector (§2.1), hosted at a stable absolute URL (not a `data:` URI).
3. **Twitter/X card tags** — absent (`twitter:card`, `twitter:title/description/image`). X falls
   back to OG for some fields, but `summary_large_image` must be declared explicitly.
4. **`robots.txt`** — absent (`public/` is empty). Crawlers default to allow-all, but there is no
   sitemap pointer and no control over preview deployments being indexed.
5. **`sitemap.xml`** — absent.
6. **Structured data (JSON-LD)** — absent. Add `SoftwareApplication` + `Organization` (§1.3).
   **No `aggregateRating`, no `review`, no user counts** — none exist yet; inventing them would
   break the no-fake-stats rule and Google's structured-data policy.
7. **`apple-touch-icon` (180×180 PNG) + web app manifest** — absent; iPhone home-screen saves
   (Isaac's own device class, and much of the Ghana/UAE audience) get a screenshot thumbnail.
8. **Crawlable content** — the app is client-rendered React: the served HTML body is an empty
   `<div id="root">`. Search engines that render JS will eventually see the landing copy; social
   scrapers (WhatsApp/LinkedIn/X) do **not** run JS, so they see only the meta tags — another
   reason §1.2.2–3 are launch-blocking. Minimum fix: a `<noscript>` summary block. Proper fix:
   prerender the landing route at build time.
9. **Indexable routes / per-view titles** — views (home/audit/saved/sprint/opportunities) are
   component state, not URLs, and `vercel.json` rewrites everything to `/index.html`. So pricing,
   how-it-works and the Opportunity Library can never rank or be linked to directly, and every
   shared link lands on home. Recommendation (coordinator decision, not done here): real routes
   for at least `/`, `/pricing`, `/opportunities`, each with its own title/description/canonical;
   keep audit/saved/sprint as app screens (`noindex` is acceptable for those).
10. **`meta name="robots"`** — absent. Optional on the production home page (default is
    index/follow), but preview/staging deployments should carry `noindex` so they don't compete
    with production. Handle via Vercel environment, not a hardcoded tag in `index.html`.
11. **Not needed — do not add:** `meta keywords` (ignored by Google), fake `author` claims,
    geo tags. `metadata.json` is repo metadata, not SEO; it does not substitute for any of the above.

### 1.3 Exact fixes (paste-ready; coordinator applies — this review does not edit product code)

Replace the current `<title>` + description + OG block in `index.html` with:

```html
<title>Innovation Engine by FWXplus | Validate before you build</title>
<meta name="description" content="Evidence-first venture validation for Ghana and UAE founders. Score an idea on six criteria, grade the evidence, run a 14-day sprint. Free audit." />
<link rel="canonical" href="[PRODUCT_URL]/" />

<!-- Open Graph / WhatsApp / LinkedIn -->
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Innovation Engine — FWXplus" />
<meta property="og:title" content="Innovation Engine by FWXplus | Validate before you build" />
<meta property="og:description" content="Kill weak ideas early. Score an idea on six criteria, grade the evidence separately, run a 14-day validation sprint. Free audit for Ghana + UAE founders." />
<meta property="og:url" content="[PRODUCT_URL]/" />
<meta property="og:image" content="[PRODUCT_URL]/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Innovation Engine Engine Core logo — gold hexagon with an off-white score line rising to a plus sign" />
<meta property="og:locale" content="en_GH" />
<meta property="og:locale:alternate" content="en_AE" />

<!-- X / Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Innovation Engine by FWXplus | Validate before you build" />
<meta name="twitter:description" content="Kill weak ideas early. Six-criterion idea audit, evidence graded separately, 14-day validation sprint. Free for Ghana + UAE founders." />
<meta name="twitter:image" content="[PRODUCT_URL]/og-image.png" />
<meta name="twitter:image:alt" content="Innovation Engine Engine Core logo — gold hexagon with an off-white score line rising to a plus sign" />

<!-- Icons (from the Engine Core vector, §2.1) -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
<link rel="manifest" href="/site.webmanifest" />
```

Notes on the copy above: title 56 chars, description 145 chars — both inside display limits.
"Kill weak ideas early" moves to the OG/social description where punch matters more than keywords;
the `<title>` keeps the searchable phrase "Validate before you build".

Add JSON-LD before `</head>` (offers state the real pricing; Pro/Team are waitlist-only, so no
checkout/`availability` claim is made for them — if in doubt, ship only the Free offer):

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Innovation Engine",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "url": "[PRODUCT_URL]/",
  "description": "Evidence-first venture validation for Ghana and UAE founders: six-criterion idea audit, evidence grading, 14-day validation sprint, sourced opportunity library.",
  "publisher": {
    "@type": "Organization",
    "name": "Frameworks x+ (FWXplus)",
    "url": "https://fwxplus.com",
    "email": "info@fwxplus.com"
  },
  "offers": [
    { "@type": "Offer", "name": "Free Audit", "price": "0", "priceCurrency": "GHS" },
    { "@type": "Offer", "name": "Free Audit", "price": "0", "priceCurrency": "AED" }
  ]
}
</script>
```

Add `public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: [PRODUCT_URL]/sitemap.xml
```

Add `public/sitemap.xml` (extend only when real routes exist, §1.2.9 — do not list state-only views):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>[PRODUCT_URL]/</loc>
    <changefreq>weekly</changefreq>
  </url>
</urlset>
```

Add a `<noscript>` fallback inside `<body>` (minimum crawlable/no-JS content until prerendering):

```html
<noscript>
  <h1>Innovation Engine by FWXplus — validate before you build</h1>
  <p>Evidence-first venture validation for Ghana and UAE founders, SME owners and small teams.
  Score an idea on six criteria, grade the evidence separately, and run a 14-day validation
  sprint before building. Free Audit: GH₵0 / AED 0. Pro GH₵149/mo / AED 79/mo and Team
  GH₵449/mo / AED 229/mo are launch pricing, waitlist-only. Contact info@fwxplus.com.</p>
</noscript>
```

### 1.4 Priority order

1. **Launch-blocking:** canonical, full OG + `og:image` (1200×630), Twitter card, shortened
   title/description. Without these, every WhatsApp/LinkedIn/X share is a bare link.
2. **Same release:** `robots.txt`, `sitemap.xml`, Engine Core favicon set + manifest, JSON-LD,
   `<noscript>` block.
3. **Next:** prerender landing route; real routes for pricing/opportunities with per-route meta;
   `noindex` on preview deployments; verify cards in WhatsApp (send to self), LinkedIn Post
   Inspector and X Card Validator once live — **not checked in this review**.

---

## 2. CIAAS — asset manifest & licence notes

### 2.1 Logo — ours

| Field | Entry |
|---|---|
| Asset | Innovation Engine logo, **Option 2 "Engine Core"** — gold hexagon housing, off-white score line rising to a `+` |
| Chosen by | Isaac, 27 Dec 2026 |
| Raster reference | `~/workspace/innovation-engine-logo/media-generation-innovation-engine-logo-engine-0-48c617c6-c2b9-49f2-a06b-99ef74fe2126.webp` (71 KB, verified present 27 Dec 2026) |
| Production form | Vector SVG recreation in progress by coordinator — **the SVG, once landed, is the master asset**; the WebP is reference only and must not ship in the product |
| Ownership / licence | Original FWXplus asset, created for this venture; © 2026 Frameworks x+ (FWXplus), all rights reserved. No third-party licence, no attribution owed. |
| Still to produce from the vector | `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180×180), `og-image.png` (1200×630, logo + "Kill weak ideas early. Validate before you build." + Ghana + UAE line), manifest icons (192/512) |
| Current in-product mark | `index.html` favicon and `src/App.tsx` `Logo()` still show a gold "FX" letterform — placeholder, **not** Engine Core. Replace both when the vector lands so site, favicon and social card match. |
| Caveats | Trademark clearance / registration **not checked** in this review — do not claim ® or "registered trademark" anywhere. The two unchosen options (funnel, gate) in the same folder are not cleared for use as product marks; archive, don't ship. |

### 2.2 Fonts — SIL Open Font License 1.1, via Google Fonts

Loaded in `index.html` from Google Fonts; stacks defined in `src/index.css`
(`--font-display` / `--font-sans` / `--font-mono`).

| Family | Role | Weights loaded | Licence |
|---|---|---|---|
| Fraunces | Display / headings | opsz 9..144, 600, 700 | SIL OFL 1.1 |
| Inter | UI / body | 400, 500, 600, 700, 800 | SIL OFL 1.1 |
| JetBrains Mono | Labels / mono | 500, 700 | SIL OFL 1.1 |

Licence notes: OFL 1.1 permits commercial use, embedding and redistribution. Conditions that
matter here: (a) the fonts may not be sold on their own; (b) if the font files are ever
redistributed or self-hosted (e.g. bundled in a repo or app), the OFL licence text and copyright
notices must travel with them; (c) modified versions may not use the reserved font names.
Serving via Google Fonts as now requires no on-page attribution; this manifest entry is the record.
Keep the `preconnect` + `display=swap` already in `index.html`.

### 2.3 Icons — lucide-react, ISC (with MIT Feather portions)

| Field | Entry |
|---|---|
| Package | `lucide-react` `^0.546.0` (`package.json`; installed 0.546.0) |
| Licence | ISC — verified in `node_modules/lucide-react/LICENSE` 27 Dec 2026: "Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2023 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2025." Feather-derived portions remain MIT. |
| Icons used (21, `src/App.tsx`) | ArrowRight, Ban, BookOpen, CalendarDays, Check, ChevronDown, Coins, Download, FlaskConical, Gauge, Mail, MapPin, Pencil, Plus, Printer, Rocket, ShieldCheck, Target, Trash2, Upload, Users |
| Obligations | ISC/MIT are permissive: commercial use, modification and distribution allowed. The copyright + permission notice must appear in all copies — i.e. keep the licence file in the repo/`node_modules` distribution and, for a public repo or shipped bundle, a `THIRD-PARTY-LICENSES` / notices file reproducing the Lucide ISC + Feather MIT notices. No on-page/UI credit is required. |
| Note | Do not describe Lucide icons as FWXplus-original artwork in any asset register; they are third-party open-source. |

### 2.4 Everything else

- **No stock photography, video, illustration or Lottie** is used anywhere in the rebuild
  (checked `src/` + `index.html` 27 Dec 2026: no `<img>`, no external media URLs; the only
  background is a CSS gradient texture in `src/index.css`, original code). Nothing to licence,
  no attribution owed. If stock is added later, it enters this manifest **before** it ships,
  with source + licence + date — per FWXplus no-fake-assets practice.
- **Copy, scoring rubric, opportunity briefs:** FWXplus-original. Opportunity Library facts carry
  their own source name + date + URL in `src/data/opportunities.ts`; hypotheses are labelled as such.
- **Runtime libraries** (React, Tailwind, Vite — MIT-family) are code dependencies, not CIAAS
  media assets; they belong in the same `THIRD-PARTY-LICENSES` file recommended in §2.3.

---

## 3. Launch copy pack

Ground rules honoured in every item below: no invented stats, users, testimonials or ratings;
Free Audit is live, Pro/Team are **waitlist-only**; pricing stated for both Ghana (GH₵) and
UAE (AED); `[link]` = `[PRODUCT_URL]` once deployed. Nothing here is to be sent/posted without
Isaac's explicit yes (public claims / contacting people sit outside standing approval, per `AGENTS.md`).

**Pricing reference (from `PLAN.md`, launch pricing):**
Free Audit GH₵0 / AED 0 (live) · Pro GH₵149/mo / AED 79/mo (waitlist) · Team GH₵449/mo / AED 229/mo (waitlist)

### 3.1 WhatsApp message (forwardable, Ghana + UAE)

> *Kill weak ideas early. Validate before you build.* ⚙️
>
> We just launched the *Innovation Engine* by FWXplus — evidence-first venture validation for Ghana + UAE founders, SME owners and small teams.
>
> Answer 18 guided questions and your idea is scored on six hard criteria (pain, willingness-to-pay, feasibility, competitive gap, compliance, distribution). Your evidence is graded separately — a high score on zero interviews gets called what it is. Then it turns the result into a 14-day validation sprint before you spend a cedi or a dirham building.
>
> *Free Audit: GH₵0 / AED 0.* No account, no card, your data stays on your device.
> Pro (GH₵149/mo · AED 79/mo) and Team (GH₵449/mo · AED 229/mo) are launch pricing — waitlist open.
>
> Run your audit: [link]
> Questions: info@fwxplus.com
>
> Analyze. Structure. Execute. — Frameworks x+ (FWXplus)

Short variant (status / broadcast teaser):

> Building something in Ghana or the UAE? Score the idea before you spend on it. Innovation Engine by FWXplus: six-criterion audit, evidence graded separately, 14-day validation sprint. Free: [link]

### 3.2 LinkedIn post

> Kill weak ideas early. Validate before you build.
>
> Most ventures don't die from bad code. They die from building something nobody pays for.
>
> Today FWXplus launches the Innovation Engine — evidence-first venture validation for founders, SME owners and small teams in Ghana and the UAE.
>
> How it works:
> • 18 guided questions score your idea on six criteria — pain frequency, willingness-to-pay evidence, infrastructure feasibility, competitive gap, compliance simplicity, distribution access. Total /30, every point explained. No black box, no AI verdict.
> • Your evidence is graded separately (A–D). A 27/30 built on zero interviews is a guess, and the engine says so.
> • The result becomes a 14-day validation sprint — interviews, channel tests and a direct price ask, with pass/fail thresholds computed from your recorded results.
> • Export a real PLAN.md, compare saved ideas, and browse a sourced Ghana/UAE Opportunity Library where facts and hypotheses are labelled as what they are.
>
> Pricing, stated plainly: Free Audit GH₵0 / AED 0, live now — no account, no card, your data stays on your device. Pro GH₵149/mo / AED 79/mo and Team GH₵449/mo / AED 229/mo are launch pricing, waitlist-only until payments ship. No fake checkout.
>
> If you're deciding what to build next in Accra, Kumasi, Dubai or Abu Dhabi, run the audit first: [link]
>
> Analyze. Structure. Execute.
> Frameworks x+ (FWXplus) · info@fwxplus.com
>
> #Ghana #UAE #Startups #VentureValidation #BuildInPublic

### 3.3 X post (230 characters incl. `[link]` placeholder)

> Kill weak ideas early. Validate before you build. Innovation Engine by FWXplus scores your idea on six criteria, grades the evidence separately, and gives you a 14-day validation sprint. Free audit for Ghana + UAE founders: [link]

Optional follow-up post (pricing, honest-status):

> Pricing, no hype: Free Audit GH₵0 / AED 0 — live. Pro GH₵149/mo / AED 79/mo, Team GH₵449/mo / AED 229/mo — launch pricing, waitlist-only until payments ship. No account, no card, data stays on your device.

### 3.4 Website venture card (fwxplus.com ventures listing)

- **Eyebrow:** FWXplus Venture · Ghana + UAE
- **Title:** Innovation Engine
- **Tagline:** Kill weak ideas early. Validate before you build.
- **Body:** Evidence-first venture validation for founders, SME owners and small teams. Score an idea on six criteria, get your evidence graded separately, and turn the verdict into a 14-day validation sprint — before you spend a cedi or a dirham building. Deterministic scoring, every point explained; no AI verdict, no hype.
- **Tags:** Venture validation · Idea audit · 14-day sprint · Opportunity Library
- **Pricing line:** Free Audit GH₵0 / AED 0 · Pro GH₵149/mo / AED 79/mo · Team GH₵449/mo / AED 229/mo (Pro/Team waitlist)
- **Status line:** Live — Free Audit open now
- **CTA:** Audit my idea — free → `[link]`
- **Card image:** Engine Core logo (§2.1) on ink `#0a0d0b`; alt text: "Innovation Engine Engine Core logo — gold hexagon with an off-white score line rising to a plus sign"

---

## 4. Handoff checklist for coordinator

- [ ] Fill `[PRODUCT_URL]` everywhere (§1.3, §3) once the deployment URL is final; re-check canonical/OG/sitemap match it exactly.
- [ ] Land Engine Core SVG; generate favicon set, `apple-touch-icon`, manifest icons, `og-image.png` (1200×630); replace "FX" placeholder in `index.html` + `src/App.tsx` `Logo()`.
- [ ] Apply §1.3 meta/JSON-LD/robots/sitemap/noscript (product-code edit — not done in this review).
- [ ] Add `THIRD-PARTY-LICENSES` (Lucide ISC + Feather MIT notices; font OFL note) to the repo.
- [ ] After deploy: verify share cards by sending the link to yourself on WhatsApp and via LinkedIn/X validators; confirm `robots.txt`/`sitemap.xml` resolve; submit sitemap in Search Console. **None of this was live-checked in this review.**
- [ ] Isaac's explicit yes before any §3 copy is sent or posted.
