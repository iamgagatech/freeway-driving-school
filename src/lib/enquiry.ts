import { messages } from '../data/business'

export const programmes = {
  manual: 'Manual',
  automatic: 'Automatic',
  unsure: 'Not sure yet',
} as const

export type Programme = keyof typeof programmes

export const experienceLevels = ['I have never driven', 'I have driven a little', 'I am coming back after a break']

export interface Enquiry {
  name: string
  phone: string
  programme: string
  experience: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const isProgramme = (value: string | null): value is Programme => value !== null && value in programmes

export function readEnquiry(form: HTMLFormElement): Enquiry {
  const data = new FormData(form)
  const text = (name: string) => String(data.get(name) ?? '').trim()
  return {
    name: text('name'),
    phone: text('phone'),
    programme: text('programme'),
    experience: text('experience'),
    message: text('message'),
  }
}

export function checkEnquiry({ name, phone, programme }: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (name.length < 2) errors.name = 'Enter your name.'

  const digits = phone.replace(/\D/g, '').replace(/^00/, '')
  if (!phone) {
    errors.phone = 'Enter a phone number we can reach you on.'
  } else if (/[^\d\s()+.-]/.test(phone)) {
    errors.phone = 'Use numbers only, for example 0803 000 0000.'
  } else if (digits.startsWith('0') ? digits.length !== 11 : digits.length < 8 || digits.length > 15) {
    errors.phone = 'Check this number. Nigerian mobile numbers have 11 digits, for example 0803 000 0000.'
  }

  if (!isProgramme(programme)) errors.programme = 'Choose manual, automatic or not sure yet.'
  return errors
}

/** The enquiry as a WhatsApp message. */
export function enquiryText({ name, phone, programme, experience, message }: Enquiry) {
  return [
    messages.enrol,
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Training: ${isProgramme(programme) ? programmes[programme] : programme}`,
    ...(experience ? [`Experience: ${experience}`] : []),
    ...(message ? ['', message] : []),
  ].join('\n')
}

/** Resolves only when the form service confirms it has the enquiry. Anything else throws. */
export async function sendEnquiry(endpoint: string, enquiry: Enquiry, trap: string) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20_000)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...enquiry,
        programme: isProgramme(enquiry.programme) ? programmes[enquiry.programme] : enquiry.programme,
        _subject: `Website enquiry from ${enquiry.name}`,
        _gotcha: trap,
      }),
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`The form service replied with status ${response.status}`)
  } finally {
    clearTimeout(timer)
  }
}
