# Freeway Driving School website

A five-page website for Freeway Driving School, Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos. Built with React, TypeScript, Vite and Tailwind CSS. The build writes every page out as finished HTML, so it loads quickly on slow connections, can be read before any JavaScript runs, and needs no server.

| Page | Address | File |
| --- | --- | --- |
| Home | `/` | `src/pages/Home.tsx` |
| About Freeway | `/about` | `src/pages/About.tsx` |
| Training Programmes | `/training` | `src/pages/Training.tsx` |
| Learner Guide | `/learner-guide` | `src/pages/LearnerGuide.tsx` |
| Contact and Enrolment | `/contact` | `src/pages/Contact.tsx` |

Any other address shows `src/pages/NotFound.tsx`.

## Run it

Needs Node.js 20 or newer.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # checks types, then writes dist/
npm run preview   # serves dist/ on http://localhost:4173
```

Vercel picks up the build settings by itself. `vercel.json` handles addresses without `.html` and caching.

## Change the facts

Address, phone, WhatsApp, opening hours, social links, Google rating, map links, form delivery and domain all live in **`src/data/business.ts`**. Change them there and every page, the footer, the search data and the prefilled messages follow.

Anything left as `null` or empty is hidden, so an unconfirmed detail never appears as a gap or a placeholder.

| To change | Edit |
| --- | --- |
| Page titles and search descriptions | `src/pages.ts` |
| Google reviews (copy them word for word) | `src/data/reviews.ts` |
| Colours and fonts | `tailwind.config.js`, `src/index.css` |

## Before launch

Each of these needs an answer from Freeway's management.

- [ ] **WhatsApp:** confirm +234 806 379 2941 is on WhatsApp. If enquiries use another line, change `whatsapp`.
- [ ] **Google rating:** open the listing, then update `score`, `reviews` and `checked` together. The figures are a dated snapshot and do not update themselves.
- [ ] **Reviews:** the quotes are from May and June 2022. Choose newer ones from the listing if you prefer, copied word for word.
- [ ] **Enquiry form:** choose who receives enquiries, then connect the form as described below.
- [ ] **Opening hours:** fill in `openingHours`.
- [ ] **Social pages:** add official profiles to `social`.
- [ ] **Map:** check that Get directions leads to the right entrance.
- [ ] **Registration steps and questions:** read through the Learner Guide and correct anything that differs from how the school works.
- [ ] **FRSC:** publish nothing about accreditation until there is a current certificate to support it.
- [ ] **Domain:** set `site.domain`. This adds canonical links and lets search engines index the site. Until then every page carries `noindex`.

## Connect the enquiry form

Until `enquiryEndpoint` is set, the form checks the learner's answers, opens WhatsApp with them filled in, and says they still have to press send. Nothing is stored.

To receive enquiries by email:

1. Create a form with a service that accepts JSON, such as Formspree, using the approved recipient's address.
2. Put the form address in `enquiryEndpoint`, for example `https://formspree.io/f/abcdwxyz`.
3. Deploy, send a test enquiry, and check that it arrives.

The page says an enquiry was received only after the service confirms it. If that fails, the answers stay in the form and the learner is offered WhatsApp or a call.

If the page's script never loads on a weak connection, the browser submits the form by itself: to the form service once it is connected, or to a WhatsApp chat with a short greeting until then.

## Pictures

The pictures in `public/images/` are illustrations. They show no people and do not claim to be Freeway's cars or premises. Replace them with the school's own photos once there are some worth using, with permission from anyone who can be recognised.

`share.jpg` is the picture shown when a link is shared on WhatsApp or social media.
