import { ArrowUpRight } from 'lucide-react'
import { EnquiryForm } from '../components/EnquiryForm'
import { CallButton, NewTab, WhatsAppButton } from '../components/ui'
import { business, messages } from '../data/business'

export function Contact() {
  const { addressLines, maps, openingHours, phone, social } = business

  return (
    <>
      <section className="on-navy bg-navy text-cream">
        <div className="wrap grid items-end gap-8 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.6rem,1.7rem+4.4vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Contact and enrolment
            </h1>
            <p className="lead mt-6 max-w-xl text-cream/85">
              Message or call if you have a question. If you are ready to enrol, fill in the form and tell us how much you
              have driven.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <WhatsAppButton message={messages.general}>Message us</WhatsAppButton>
            <CallButton look="outline-light">Call {phone.display}</CallButton>
          </div>
        </div>
      </section>

      <div className="wrap grid gap-14 py-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-24">
        <section id="enrol" className="scroll-mt-0 self-start rounded-3xl bg-cream-paper p-6 shadow-card sm:p-9 xl:p-12">
          <EnquiryForm />
        </section>

        <section aria-labelledby="find-us">
          <h2 id="find-us" className="h3">
            Where to find us
          </h2>
          <address className="lead mt-4 not-italic">
            {addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {openingHours ? (
            openingHours.map((hours) => (
              <p key={hours.label} className="mt-4">
                {hours.label}
              </p>
            ))
          ) : (
            <p className="mt-4 text-muted">Please call before you travel so that someone is free to see you.</p>
          )}
          <iframe
            src={maps.embed}
            title={`Map showing ${business.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="mt-6 h-72 w-full rounded-2xl border-0 bg-cream-warm lg:h-80"
          />
          <a href={maps.directions} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-5 w-full">
            Get directions
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            <NewTab />
          </a>
          {social.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {social.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                    {link.label}
                    <NewTab />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </div>
    </>
  )
}
