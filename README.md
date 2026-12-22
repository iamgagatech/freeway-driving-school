# Freeway Driving School — Conversion One-Pager (Concept Demo)

A premium, mobile-first Vite + React + TypeScript + Tailwind one-page concept for **Freeway Driving School**, Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos. Built for recognition and WhatsApp enquiries from dossier-verified facts — without invented prices, durations, instructors, testimonials, badges or enrolment promises.

Deliverables:
- **The website:** `index.html`, `src/App.tsx`, `src/data/business.ts`, `src/index.css`, `public/`
- **The pitch kit:** [`PITCH_KIT.md`](./PITCH_KIT.md) (WhatsApp, IG DM, email, voice note, walkthrough, follow-ups, objections, offer, ROI, seller checklist)

---

## Run instructions

Requires Node.js 20+ (built and verified with Node 22).

```bash
npm i
npm run dev
# Opens on http://localhost:5173 (bound to 0.0.0.0 for preview proxies)

npm run build
# Type-checks with tsc --noEmit, then outputs static production files to dist/

npm run preview
# Serves the production build locally (default port 4173)
```

To pin the dev server explicitly to port 5173:

```bash
npm run dev -- --port 5173
```

### Deploy with Netlify Drop (for a shareable `[DEMO_LINK]`)

1. Run `npm i` and `npm run build`.
2. Open **https://app.netlify.com/drop** in your browser.
3. Drag the generated **`dist/` folder** (the folder itself, not its parent project folder) onto the page. Sign in to Netlify if prompted.
4. Open the resulting public `https://...netlify.app` link on your phone in a normal browser. `public/_redirects` is already included (`/* /index.html 200`).
5. Keep **`noindex, nofollow`** on this demo link — it is a concept preview with `[COLLECT FROM OWNER]` slots, not the indexed public launch site.
6. Put that public URL into `[DEMO_LINK]` in `PITCH_KIT.md`.

---

## PART A — Speed design system (decisions)

- **Identity / display font:** **Fraunces Variable** — optical-size serif with warm editorial authority; weights used: **500 (medium, including italic tagline) and 600 (semibold, including italic slot headings)**. Self-hosted via `@fontsource-variable/fraunces`.
- **Workhorse body font:** **Manrope Variable** — clean, open and legible at small mobile sizes; weights used: **400 (regular body), 500 (medium), 600 (semibold), 700 (bold) and 800 (extrabold micro-labels)**. Self-hosted via `@fontsource-variable/manrope`.
  - Neither font is on the banned identity list (Inter, Roboto, Poppins, Montserrat, Lato, Open Sans); no external Google Fonts request blocks first render.
- **Palette:**
  - **Primary:** deep charcoal `#181D1A` (supporting dark tones `#111512` and `#232A25`)
  - **Accent:** controlled road-mark amber `#E9A825` (bright highlight `#F5BD3B`, pale tint `#F8E4B5`, accessible ink on ivory `#6B4800` / focus outline `#8C5E00`)
  - **Neutrals:** warm ivory `#F6F1E7`, secondary ivory `#EFE7D8`, paper `#FCF9F3`, sand `#E9DFC9`, muted body text `#5D615A`
  - **Dark section color:** `#181D1A` (hero, proof, final enquiry band)
  - **Bans respected:** no `#3B82F6`, no `#8B5CF6`, no blue→purple gradients, no racing stripes/speedometer motifs, no supercar showroom framing.
- **ONE signature drama treatment:** **edge-lit frame** (`.edge-lit`) — a fine amber border, warm inner top edge highlight and restrained dark depth shadow. Applied consistently to the hero photo frame, Why Freeway banner, dark reviews proof panel, location address card and final CTA container.
- **ONE CTA hover signature:** **fill-sweep** (`.btn-sweep`) — a left-to-right colour wipe with paired high-contrast text colours; disabled/shortened under reduced-motion CSS.
- **Motion:** `framer-motion` via `<MotionConfig reducedMotion="user">`, **3 moments total** (hero copy entrance, trust-strip reveal, final-CTA invitation reveal). Every moment animates `y` position only (no hidden `opacity: 0` blocking LCP or reduced-motion legibility), and `MotionConfig reducedMotion="user"` gates motion behind `prefers-reduced-motion`, backed by a CSS `prefers-reduced-motion: reduce` override.

---

## Personalization swap-file: `src/data/business.ts`

All editable business claims, labels, links, navigation items, messages, prompts, FAQ answers and form strings live in **`src/data/business.ts`**, with editable entries marked **`// ⚠️ CONTENT: ...`**. `src/App.tsx` maps that data into components and icons.

Functions in that file:
- `whatsappDigits` = `'2348063792941'` and `whatsappUrl(message)` → `https://wa.me/2348063792941?text=<encoded message>`
- `buildEnquiryMessage(values)` builds the multi-line WhatsApp message from the enquiry form.

### Photos & `PlaceholderImg`
- Photos currently in `public/images/` are **AI-generated visual reference placeholders**, each carrying a visible **`PHOTO PLACEHOLDER`** badge and an honest alt text — they are **not** claimed to be Freeway's instructors, vehicles or premises.
- Every photo slot and portrait slot states **ideal dimensions** and a **source hint** (including their IG grid, first 6 posts, with permission, or an owner-approved shot).
- Instructor bios use neutral silhouettes (`PortraitArtwork`) inside `PlaceholderImg` and carry **`[COLLECT FROM OWNER]`** and explicit name/role/bio prompts — zero invented people.
- Student experiences shows the supplied rating snapshot and the four genuine review themes, plus two clearly labelled **verbatim review slots** rather than fake quotations.

When swapping a hero image, update `business.hero.image.src`, `srcSet` (or clear it if you only supply one image and update `index.html`'s `<link rel="preload">` to match), and `width`/`height` so intrinsic aspect ratio matches the new file. Keep compressed `.webp` images and descriptive honest `alt` text.

---

## Section order and conversion paths

1. Sticky header (brand, section navigation, WhatsApp CTA, accessible Escape-closable mobile menu) + skip link.
2. **Hero:** one sole `<h1>` for **Freeway Driving School**, Ajah/Addo Road location, exact tagline *“Learn with confidence. Drive with responsibility.”*, supplied `4.8/5` and verifiable phrase **“Rated by 241 Google reviewers”**, Praise Plaza card, WhatsApp primary CTA (`Enquire About Lessons`) and WhatsApp secondary CTA (`Explore Training Options`) plus a plain anchor to training details.
3. **Trust bar:** supplied rating snapshot, advertised vehicle types, verified location, direct WhatsApp number — each clearly qualified.
4. **Training programmes:** Manual and Automatic cards (only the two advertised vehicle types claimed), fee prompts without prices, guidance chooser, and an explicit owner-collection strip for official course names, prices, duration and curriculum.
5. **Why Freeway:** four genuine review themes (patient instructors, friendly administration, scheduling assistance, confidence-building) paraphrased as themes, never fake quotes; low-pressure WhatsApp banner.
6. **Meet the instructors:** three intentional `[COLLECT FROM OWNER]` profile slots in a swipeable snap row on mobile and grid on desktop.
7. **Student experiences (proof):** `4.8` snapshot, review-theme summary, two verbatim Google review slots, curriculum-clarity note, link to look up Freeway on Google.
8. **Enrolment process:** communication flow (message → confirm current details → follow staff's confirmed registration instructions) plus owner-collection items for official requirements, payment options, scheduling rules and accreditation documents.
9. **FAQs:** fees, duration, manual/automatic options, registration requirements, nervous beginners, curriculum and location — each answer links to a tailored WhatsApp question.
10. **Location:** verified address, phone, `@freewaydriving`, hours collection slot, Google Maps links and keyless Google Maps `<iframe>` embed with an illustrated area fallback underneath when Maps is unreachable (for example, in a network-restricted sandbox).
11. **Final CTA + enquiry form:** direct WhatsApp CTA, phone link and accessible form that **prepares** a WhatsApp message to `+234 806 379 2941`. Nothing is stored on a server and nothing is sent until the visitor presses **Send in WhatsApp**. A fallback tap link appears after submission in case pop-ups are blocked.
12. Footer and thumb-friendly mobile sticky WhatsApp bar (`Enquire on WhatsApp`, with click-to-call `tel:` links kept as phone-info links in Location, Final CTA and Footer; desktop floating WhatsApp pill). Every styled CTA button is a prefilled WhatsApp action.

---

## ⚠️ VERIFY — non-negotiable human checks before launch

The dossier's warnings are deliberately built into this checklist. Do not clear these by assumption.

1. **`.com.ng` domain ownership and status:**
   - A third-party directory mentions `freewaydrivingschool.com.ng`, but ownership, DNS and current site functionality are **unconfirmed**.
   - `index.html` intentionally has **no canonical tag and no domain `url` in JSON-LD**. Do not point the site, add canonical links or tell Google to index a domain until Freeway proves control of it.
2. **Do NOT confuse with the Maryland school:**
   - Never link to, copy photos from, or set SEO/domain data to **`fwdrivingschool.com`** (an unrelated Maryland driving school).
   - Current verified identity links are phone **`+234 806 379 2941`** and Instagram **`https://www.instagram.com/freewaydriving/`**.
3. **Google rating and review count (4.8/5, 241):**
   - Dossier labels these a **supplied snapshot — verify before launch**.
   - Verify the live Google Business Profile for the **Ajah / Praise Plaza** Freeway Driving School before public launch and before sending “240+” claims in sales outreach. Update `business.hero`, `business.trust`, `business.proof` and the JSON-LD `aggregateRating` in `index.html` to the same confirmed values (or remove the rating block if it cannot be verified).
   - Replace `mapsSearchUrl`, `mapsDirectionsUrl` and `googleReviewsSearchUrl` in `business.contact` with Freeway's **direct Google Business Profile / Place links** once the owner confirms the exact listing, and confirm the embedded map pin lands on the right building at Praise Plaza. Current URLs are honest Maps/Google searches from the supplied address, not guessed Place IDs.
4. **Official course names, prices, duration and curriculum:**
   - Only **Manual and automatic vehicles advertised** is claimed. No course prices or lesson lengths are invented.
   - Collect Freeway's current package sheet, what each fee includes, payment options, total duration and lesson length, and replace or remove the `[COLLECT FROM OWNER]` strips and FAQ “being confirmed” copy before launch.
5. **Curriculum-related negative review — management clarification required (Critical Warning #8):**
   - The dossier notes a curriculum-related negative review. It is **not reproduced publicly** on this demo and is **not dismissed** with a defensive claim.
   - Have Freeway's management review the complaint, confirm what theory/practical content is genuinely delivered in each package, and approve accurate curriculum wording (and whether/how to respond on Google is management's decision). Public copy currently invites learners to ask what is covered; only replace that with a curriculum summary once management confirms it.
6. **Instructor profiles and approved photographs:**
   - Collect real names, roles/teaching focus, short approved bios, consent to use likenesses and high-resolution photos (suggested portrait `800 × 1000px`, source: each instructor directly). Replace or intentionally reduce/remove empty portrait slots before public launch — never keep placeholder bios live.
7. **Student testimonials:**
   - Only the four supplied review **themes** are summarised. The two review boxes contain instructions, not reviews.
   - Before launch, either paste **verbatim, unchanged** quotes from Freeway's live Google reviews with accurate reviewer attribution/date, or remove those quote cards. Never put words in quotation marks that were not actually reviewed.
8. **No unverified accreditation badges:**
   - None are displayed. Add logos or claims (licences, FRSC/other affiliations) **only** if management supplies current documentation and approves exact wording.
9. **No guaranteed enrolments or invented money math:**
   - The site makes no promise of enrolment volume. Pitch payback uses Freeway's confirmed profit per enrolment and your real `[BUILD_PRICE]` and `[MONTHLY_PRICE]` — the dossier supplies no fees or build prices.
10. **Opening hours:**
    - Not supplied in the dossier. Site asks visitors to confirm on WhatsApp before visiting. Publish hours only once confirmed.

### Switching from concept demo to public launch
Once real launch is approved and items above are verified:
1. In `index.html`, change `<meta name="robots" content="noindex, nofollow" />` to index/follow (or remove it).
2. Add `<link rel="canonical">` and schema `url` **only** for the verified Freeway domain.
3. In `src/data/business.ts` and components:
   - Replace photo placeholders (and remove the visible `PHOTO PLACEHOLDER` badges and instructions-only `figcaption` captions once real photos are in, while keeping accessible captions where helpful).
   - Fill instructor and verbatim review slots or remove empty placeholder cards cleanly.
   - Replace `[COLLECT FROM OWNER]` strips with confirmed facts (or remove those demo-only collection strips).
   - Update footer disclaimer and rating snapshot notes (`Concept preview…`, `verify live before launch`) only after verification is complete.
4. Add Open Graph image (`og:image`) only from an owner-approved real photo with its public absolute URL once the domain is live.
5. Re-run `npm run build` and test every CTA on a phone (confirm links open WhatsApp to the right number, without sending test spam).

---

## SEO, accessibility, performance and truth details

- **SEO fundamentals (demo `noindex`):** descriptive `<title>` and meta description, Open Graph and Twitter card tags, `en` language and `en_NG` locale, LocalBusiness JSON-LD with real address/phone/Instagram only (no guessed URL, opening hours, geo coordinates or email), semantic landmarks, internal anchors and a `public/_redirects` file.
- **Accessibility:** one `<h1>`, sequential `<h2>`/`<h3>` headings without skipped levels, skip link to `#main-content`, labelled landmarks and form controls, `aria-invalid` + `role="alert"` on the name error, native `<details>/<summary>` FAQs (full keyboard support), visible `:focus-visible` outlines with ≥4.5:1 outline contrast on their surrounding surface (`#8C5E00` on light, `#F5BD3B` on dark), ≥44px touch targets on interactive controls, Escape closes mobile menu, reduced-motion respected in CSS and Framer Motion.
- **Performance:** self-hosted variable fonts (no external font CSS connection), hero reference images preloaded and rendered with `loading="eager"` + `fetchpriority="high"` and responsive 800w/1200w `srcSet`, all below-fold images and map iframe lazy-loaded, explicit image dimensions to limit layout shift, a clean DOM and no heavy video/carousel libraries. Production JS bundle is ~350 kB uncompressed (~107 kB gzip) including React, Framer Motion and icons.
- **Maps in restricted environments:** this sandbox allows outbound traffic only to GitHub/npm/PyPI hosts, so `google.com` map tiles cannot load *inside sandbox QA* — the labelled area-guide fallback renders cleanly behind the iframe. On a normal user's phone/browser with Google access, the live Google Maps embed can render; always verify the pin before launch.

---

## QA summary (verified)

Both the **port 5173 dev preview** and a **fresh `npm run build` served via `vite preview`** passed the automated browser suite with **0 failed checks**, **0 `axe-core` violations**, **0 console errors/warnings** and **0 page errors**. Local JSON reports are in `.qa/results-dev-5173.json` and `.qa/results-prod-4173.json` (`.qa/` is git-ignored local QA output).

Verified specifics:
- `npm run build` (`tsc --noEmit && vite build`) passes cleanly; production JS is ~349.4 kB (~107.3 kB gzip) and CSS ~38.9 kB (~10.9 kB gzip).
- **Exact viewport widths tested:** 320, 360, 375, 390, 768 and 1440 px. At every width `innerWidth === visualViewport.width === clientWidth === document/body scrollWidth === requested width` (fixed a 4px header minimum-content expansion at 320px so there is genuinely zero horizontal pan on narrow phones). Mobile bottom bar is a single full-width `Enquire on WhatsApp` CTA so every styled CTA is a prefilled WhatsApp link (`wa.me/2348063792941?text=...` with non-empty prefilled text).
- **Semantics & touch:** exactly 1 H1 (`Freeway Driving School`), sequential headings without jumps, all interactive controls ≥44×44px (mobile sticky bar button 48px tall), all internal anchor targets exist and clicked nav links leave every H2 below the sticky header with the correct `#hash`.
- **Interactive flows:** skip link is first Tab stop, focuses `main` and next Tab lands inside `main`; mobile menu opens, has ≥44px links, closes on Escape and closes on link click; native FAQs open/close with Enter; blank form name shows accessible error, focuses input and sets `aria-invalid="true"`; choosing `Automatic lessons` + filling fields and clicking the **submit button** opens a `https://wa.me/2348063792941?text=...` tab containing the entered name, interest, experience, timing and notes (network intercepted in QA so nothing external was contacted), plus a matching fallback link.
- **SEO/truth:** `noindex, nofollow` present; LocalBusiness JSON-LD parses and contains only verified name, Ajah address, phone, Instagram and supplied `4.8`/`241` snapshot with no invented URL, geo, hours or email; no currency prices or wrong domains (`fwdrivingschool.com` / assumed `.com.ng`) appear in body text or links.
- **Performance:** hero image has `loading="eager"`, `fetchpriority="high"` and preloaded responsive `srcSet`; below-fold images and map iframe use `loading="lazy"`. Local lab LCP measured **176–260ms** on the production build across all 6 viewports and **300–780ms** in dev (well inside the ≤2.5s budget; real-world mobile networks will vary — re-test on the deployed Netlify URL).
- **Reduced motion & accessibility audit:** under `prefers-reduced-motion: reduce`, smooth scrolling becomes `auto` and hero/final headings remain opacity 1 with no transform animation or runtime errors. `axe-core` tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa` (with FAQs expanded) returned **0 violations**. High-contrast focus outlines are explicit (`#8C5E00` on light surfaces, `#F5BD3B` on dark surfaces).

### Still needs a human (not automatable from this sandbox)
- Outbound internet here is restricted to GitHub/npm/PyPI hosts, so **live Google Maps tiles, live Google review counts and Instagram itself cannot be fetched from the sandbox**. Their URLs/iframe `src` are wired from the verified address and handle; the map renders the labelled fallback cleanly when offline. Verify live on a normal connection/phone.
- Business/domain/rating/fee/curriculum verifications listed in **⚠️ VERIFY** above.
