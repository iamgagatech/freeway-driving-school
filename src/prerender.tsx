/** Turns each page into finished HTML at build time. Used by vite.config.ts, never by the browser. */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Site } from './Site'
import { business, site, siteOrigin } from './data/business'
import { mainPages, pages, type PageId } from './pages'

const shareImage = `${siteOrigin}/images/share.jpg`

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const pageUrl = (id: PageId) => siteOrigin + pages[id].path

/** Confirmed facts only. The Google rating stays out: Google does not accept ratings copied from another site. */
function localBusiness() {
  const { address, openingHours, social } = business
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    description: 'Driving school teaching manual and automatic driving.',
    telephone: business.phone.dial,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${address.place}, ${address.street}`,
      addressLocality: address.area,
      addressRegion: address.state,
      addressCountry: address.countryCode,
    },
    hasMap: business.maps.listing,
    image: shareImage,
    ...(site.domain && { url: siteOrigin }),
    ...(social.length > 0 && { sameAs: social.map((link) => link.href) }),
    ...(openingHours && {
      openingHoursSpecification: openingHours.flatMap(({ open }) =>
        open ? { '@type': 'OpeningHoursSpecification', dayOfWeek: open.days, opens: open.from, closes: open.to } : [],
      ),
    }),
  }
}

function head(id: PageId) {
  const { title, description } = pages[id]
  const indexable = site.domain !== null && id !== 'notFound'
  const meta = (key: 'name' | 'property', name: string, content: string) =>
    `<meta ${key}="${name}" content="${escape(content)}" />`

  return [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    indexable
      ? `<link rel="canonical" href="${escape(pageUrl(id))}" />`
      : meta('name', 'robots', 'noindex, nofollow'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', business.name),
    meta('property', 'og:locale', 'en_NG'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', pageUrl(id)),
    meta('property', 'og:image', shareImage),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${business.name}, ${business.address.area}, ${business.address.state}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script type="application/ld+json">${JSON.stringify(localBusiness()).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export function renderPage(id: PageId) {
  return {
    head: head(id),
    body: renderToString(
      <StrictMode>
        <Site page={id} />
      </StrictMode>,
    ),
  }
}

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${mainPages.map((id) => `  <url><loc>${escape(pageUrl(id))}</loc></url>`).join('\n')}
</urlset>
`

export const robots = () => `User-agent: *
Allow: /

Sitemap: ${siteOrigin}/sitemap.xml
`
