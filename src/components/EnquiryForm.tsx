import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { business, callHref, messages, whatsappHref } from '../data/business'
import {
  checkEnquiry,
  enquiryText,
  experienceLevels,
  isProgramme,
  programmes,
  readEnquiry,
  sendEnquiry,
  type EnquiryErrors,
} from '../lib/enquiry'
import { WhatsAppIcon } from './ui'

type Status =
  | { step: 'editing' | 'sending' }
  | { step: 'sent'; name: string; phone: string }
  | { step: 'failed' | 'opened' | 'blocked'; whatsapp: string }

const { enquiryEndpoint: endpoint, phone, whatsapp: whatsappNumber } = business

/**
 * Where the browser sends the form by itself if the page's script never arrived.
 * Without this, pressing the button on a bad connection would lose the enquiry.
 */
const withoutScript = endpoint
  ? { action: endpoint, method: 'post' }
  : { action: `https://wa.me/${whatsappNumber}`, method: 'get' }

export function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null)
  const confirmation = useRef<HTMLHeadingElement>(null)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>({ step: 'editing' })

  // Links from the training page arrive with ?programme=manual or ?programme=automatic.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('programme')
    if (!isProgramme(wanted)) return
    const choice = form.current?.querySelector<HTMLInputElement>(`input[value="${wanted}"]`)
    if (choice) choice.checked = true
  }, [])

  useEffect(() => {
    if (status.step === 'sent') confirmation.current?.focus()
  }, [status.step])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.step === 'sending') return

    const enquiry = readEnquiry(event.currentTarget)
    const found = checkEnquiry(enquiry)
    setErrors(found)
    const firstProblem = Object.keys(found)[0]
    if (firstProblem) {
      setStatus({ step: 'editing' })
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstProblem}"]`)?.focus()
      return
    }

    const whatsapp = whatsappHref(enquiryText(enquiry))

    if (!endpoint) {
      const tab = window.open(whatsapp, '_blank')
      if (tab) tab.opener = null
      setStatus({ step: tab ? 'opened' : 'blocked', whatsapp })
      return
    }

    const trap = String(new FormData(event.currentTarget).get('_gotcha') ?? '')
    setStatus({ step: 'sending' })
    try {
      await sendEnquiry(endpoint, enquiry, trap)
      setStatus({ step: 'sent', name: enquiry.name, phone: enquiry.phone })
    } catch {
      setStatus({ step: 'failed', whatsapp })
    }
  }

  // Once a field has been flagged, clear the message as soon as it is fixed.
  function recheck(event: FormEvent<HTMLFormElement>) {
    if (Object.keys(errors).length === 0) return
    const current = checkEnquiry(readEnquiry(event.currentTarget))
    setErrors(Object.fromEntries(Object.entries(current).filter(([field]) => field in errors)))
  }

  if (status.step === 'sent') {
    return (
      <div>
        <h2 ref={confirmation} tabIndex={-1} className="h3 outline-none">
          Thank you, {status.name}. We have your enquiry.
        </h2>
        <p className="mt-4">
          We will get back to you on {status.phone}. If that number is wrong or you need us sooner, call{' '}
          <a href={callHref} className="font-bold underline underline-offset-4">
            {phone.display}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      ref={form}
      {...withoutScript}
      noValidate
      onSubmit={submit}
      onChange={recheck}
      aria-labelledby="enquiry-title"
    >
      <h2 id="enquiry-title" className="h3">
        Enrolment enquiry
      </h2>
      {endpoint ? null : (
        <noscript>
          <p className="mt-4 font-semibold">
            This form needs JavaScript. Please message or call us on {phone.display} instead.
          </p>
        </noscript>
      )}

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="field"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name && 'name-error'}
          />
        </Field>
        <Field id="phone" label="Phone or WhatsApp number" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            className="field"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone && 'phone-error'}
          />
        </Field>
      </div>

      <fieldset
        role="radiogroup"
        className="mt-6"
        aria-invalid={Boolean(errors.programme)}
        aria-describedby={errors.programme && 'programme-error'}
      >
        <legend className="mb-2 font-bold">What would you like to learn?</legend>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_1.15fr]">
          {Object.entries(programmes).map(([value, label]) => (
            <label key={value} className="choice">
              <input type="radio" name="programme" value={value} required />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="programme-error">{errors.programme}</FieldError>
      </fieldset>

      <div className="mt-6 grid gap-6">
        <Field id="experience" label="How much have you driven?" optional>
          <select id="experience" name="experience" className="field" defaultValue="">
            <option value="">Choose one</option>
            {experienceLevels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </Field>
        <Field id="message" label="Anything else?" optional>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={1000}
            className="field"
            aria-describedby="message-hint"
          />
          <p id="message-hint" className="mt-2 text-[0.95rem] text-muted">
            For example, the days and times that suit you, or when you would like to start.
          </p>
        </Field>
      </div>

      {endpoint ? (
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      ) : (
        <input type="hidden" name="text" value={messages.enrol} />
      )}

      <button
        type="submit"
        disabled={status.step === 'sending'}
        className="btn btn-orange mt-8 w-full !px-2 sm:w-auto sm:!px-[1.6rem]"
      >
        {endpoint ? (
          status.step === 'sending' ? (
            'Sending your enquiry'
          ) : (
            'Send enquiry'
          )
        ) : (
          <>
            <WhatsAppIcon className="h-5 w-5" />
            Continue on WhatsApp
          </>
        )}
      </button>

      <p className="mt-4 max-w-prose text-[0.95rem] text-muted">
        {endpoint
          ? 'Your details go to the Freeway team so they can reply to you.'
          : 'This opens WhatsApp with your answers filled in. Press send there and your message comes straight to us. This website keeps no copy.'}
      </p>

      <div role="status">
        {status.step === 'opened' || status.step === 'blocked' ? (
          <Notice>
            <p className="font-bold">
              {status.step === 'opened' ? 'Now press send in WhatsApp' : 'Your message is ready'}
            </p>
            <p className="mt-1">
              {status.step === 'opened'
                ? 'We only receive your enquiry once you send it there. If WhatsApp did not open, '
                : 'Your browser stopped WhatsApp from opening by itself. '}
              <WhatsAppRetry href={status.whatsapp}>
                {status.step === 'opened' ? 'open it again' : 'Open WhatsApp and press send'}
              </WhatsAppRetry>
              {status.step === 'opened' ? ' or call ' : ', or call '}
              <PhoneLink />.
            </p>
          </Notice>
        ) : null}
      </div>
      <div role="alert">
        {status.step === 'failed' ? (
          <Notice problem>
            <p className="font-bold">Your enquiry was not sent</p>
            <p className="mt-1">
              Your answers are still here. Check your connection and try again,{' '}
              <WhatsAppRetry href={status.whatsapp}>send them on WhatsApp</WhatsAppRetry>, or call <PhoneLink />.
            </p>
          </Notice>
        ) : null}
      </div>
    </form>
  )
}

interface FieldProps {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: ReactNode
}

function Field({ id, label, optional = false, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-bold">
        {label}
        {optional ? <span className="font-medium text-muted"> (optional)</span> : null}
      </label>
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  )
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} className="mt-2 text-[0.95rem] font-semibold text-[#A32212]">
      {children}
    </p>
  )
}

function Notice({ problem = false, children }: { problem?: boolean; children: ReactNode }) {
  return (
    <div className={`mt-6 rounded-xl border p-5 ${problem ? 'border-[#A32212] bg-[#FBEAE6]' : 'border-navy/30 bg-orange-pale/60'}`}>
      {children}
    </div>
  )
}

function WhatsAppRetry({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
      {children}
    </a>
  )
}

function PhoneLink() {
  return (
    <a href={callHref} className="whitespace-nowrap font-bold underline underline-offset-4">
      {phone.display}
    </a>
  )
}
