/**
 * Every public fact about the school lives in this file. Pages, page titles,
 * structured data, the sitemap and the enquiry form all read from here.
 *
 * Anything set to null or left empty is hidden across the whole site, so leave
 * it that way until Freeway's management has confirmed it.
 */

export interface OpeningHours {
  /** What visitors read, e.g. 'Monday to Saturday, 8am to 6pm' or 'Sunday, closed'. */
  label: string
  /** The same hours for search engines, e.g. { days: ['Monday', 'Tuesday'], from: '08:00', to: '18:00' }. Leave out when closed. */
  open?: { days: string[]; from: string; to: string }
}

export interface SocialLink {
  label: string
  href: string
}

const address = {
  place: 'Praise Plaza, Skido Bus Stop',
  street: 'Addo Road',
  area: 'Ajah',
  state: 'Lagos',
  country: 'Nigeria',
  countryCode: 'NG',
}

const mapSearch = encodeURIComponent(
  `Freeway Driving School, ${address.place}, ${address.street}, ${address.area}, ${address.state}`,
)

export const business = {
  name: 'Freeway Driving School',
  shortName: 'Freeway',
  address,
  addressLines: [
    address.place,
    `${address.street}, ${address.area}`,
    `${address.state}, ${address.country}`,
  ],

  phone: { display: '+234 806 379 2941', dial: '+2348063792941' },

  /** Digits only, with country code. Change this if WhatsApp uses a different line. */
  whatsapp: '2348063792941',

  openingHours: null as OpeningHours[] | null,

  /** Official profiles only, e.g. { label: 'Instagram', href: 'https://…' }. */
  social: [] as SocialLink[],

  /** A dated snapshot, not a live figure. Recheck the listing and update all three values together. */
  googleRating: { score: 4.8, reviews: 241, checked: '22 December 2026' },

  /** All three open Freeway's own Google listing, not the separate pin for Praise Plaza. */
  maps: {
    listing: 'https://www.google.com/maps?cid=5507642119809637635',
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapSearch}&destination_place_id=ChIJ57Xa1qvwOxARA507xVMTb0w`,
    embed: `https://www.google.com/maps?q=${mapSearch}&z=16&output=embed`,
  },

  /**
   * Where the enquiry form is delivered, e.g. a Formspree form address such as
   * 'https://formspree.io/f/abcdwxyz'. While this is null the form hands the
   * learner's answers to WhatsApp instead and says so.
   */
  enquiryEndpoint: null as string | null,
}

export const site = {
  /**
   * The confirmed public address, e.g. 'https://example.com.ng'. Setting it adds
   * canonical links and lets search engines index the site. While it is null
   * every page asks search engines to stay away.
   */
  domain: null as string | null,
  /** Where the site is served today. Used for link previews until `domain` is set. */
  currentAddress: 'https://freeway-driving-school.vercel.app',
}

export const siteOrigin = (site.domain ?? site.currentAddress).replace(/\/+$/, '')

export const callHref = `tel:${business.phone.dial}`

export const whatsappHref = (message: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`

const hello = `Hello ${business.name},`

/** Prefilled WhatsApp messages. Learners can edit them before sending. */
export const messages = {
  general: `${hello} I would like to ask about driving lessons.`,
  manual: `${hello} I would like to learn to drive a manual car. Please send me your current fees and lesson times.`,
  automatic: `${hello} I would like to learn to drive an automatic car. Please send me your current fees and lesson times.`,
  fees: `${hello} please send me your current fees, how long the course takes and what it covers.`,
  neverDriven: `${hello} I have never driven before and I would like to start. Would you suggest manual or automatic?`,
  drivenALittle: `${hello} I have driven a little and I would like proper lessons. Would you suggest manual or automatic?`,
  returning: `${hello} I used to drive and I am coming back after a break. What would you suggest?`,
  question: `${hello} I have a question about registering for lessons.`,
  enrol: `${hello} I would like to enrol for driving lessons.`,
}
