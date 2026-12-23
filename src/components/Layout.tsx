import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { business, callHref, messages, whatsappHref } from '../data/business'
import { mainPages, pages, type PageId } from '../pages'
import { CallButton, LinkButton, Mark, NewTab, WhatsAppButton } from './ui'

export function Layout({ page, children }: { page: PageId; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer page={page} />
      {page !== 'contact' ? <ActionBar /> : null}
    </>
  )
}

function Header({ page }: { page: PageId }) {
  const menu = useRef<HTMLDialogElement>(null)

  function openMenu() {
    // Phones too old for pop-up menus go to the same list of pages in the footer.
    if (menu.current?.showModal) menu.current.showModal()
    else window.location.hash = 'pages'
  }

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-cream">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.625rem]">
        <Brand className="text-navy" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1 xl:gap-3">
            {mainPages.map((id) => (
              <li key={id}>
                <a
                  href={pages[id].path}
                  aria-current={id === page ? 'page' : undefined}
                  className="flex min-h-11 items-center px-3 text-[0.95rem] font-semibold decoration-orange decoration-2 underline-offset-[0.55em] hover:underline aria-[current]:underline"
                >
                  {pages[id].nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <WhatsAppButton
            message={messages.general}
            look="navy"
            className="!hidden !min-h-11 !px-5 !py-2 text-[0.95rem] md:!inline-flex"
          >
            Message us
          </WhatsAppButton>
          <button
            type="button"
            onClick={openMenu}
            className="-mr-2 flex min-h-11 items-center gap-2 rounded-full px-2 font-semibold lg:hidden"
          >
            Menu
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog ref={menu} aria-label="Menu" className="menu on-navy">
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <Brand className="text-navy-soft [&_span]:text-cream" />
            <button
              type="button"
              onClick={() => menu.current?.close()}
              className="-mr-2 flex min-h-11 items-center gap-2 rounded-full px-2 font-semibold"
            >
              Close
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="All pages" className="wrap flex grow flex-col justify-center py-6">
            <ul onClick={() => menu.current?.close()}>
              {mainPages.map((id) => (
                <li key={id} className="border-b border-cream/15 last:border-0">
                  <a
                    href={pages[id].path}
                    aria-current={id === page ? 'page' : undefined}
                    className="flex min-h-[3.75rem] items-center py-2 font-display text-[1.75rem] font-medium leading-tight tracking-[-0.025em] aria-[current]:text-orange"
                  >
                    {pages[id].name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap grid shrink-0 gap-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-2 sm:grid-cols-2">
            <WhatsAppButton message={messages.general}>Ask about lessons</WhatsAppButton>
            <CallButton look="outline-light">Call {business.phone.display}</CallButton>
          </div>
        </div>
      </dialog>
    </header>
  )
}

function Brand({ className }: { className: string }) {
  return (
    <a href="/" className={`flex min-h-11 items-center gap-2.5 ${className}`}>
      <Mark className="h-10 w-10" />
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] font-semibold leading-none tracking-[-0.03em]">
          {business.shortName}
        </span>
        <span className="mt-1 block text-xs font-semibold leading-none">
          <span className="sr-only"> </span>Driving School, {business.address.area}
        </span>
      </span>
    </a>
  )
}

/** Call and WhatsApp within thumb reach on phones, shown once the page's own buttons scroll away. */
function ActionBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScreen = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) onScreen.add(target)
        else onScreen.delete(target)
      }
      setShown(onScreen.size === 0)
    })
    document.querySelectorAll('[data-actions]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <aside aria-label="Quick contact" className="action-bar" data-shown={shown}>
      <CallButton className="!min-h-12 basis-[36%] !px-4">Call</CallButton>
      <WhatsAppButton message={messages.general} className="!min-h-12 grow !px-4">
        WhatsApp us
      </WhatsAppButton>
    </aside>
  )
}

const closing: Partial<Record<PageId, { heading: string; text: string; message: string }>> = {
  home: {
    heading: 'Tell us where you are starting from.',
    text: 'Never driven, or driving again after a long break? Send a message and we will suggest where to begin.',
    message: messages.general,
  },
  about: {
    heading: 'Want to know more before you start?',
    text: 'Ask us about the instructors, the cars or how lessons work.',
    message: messages.general,
  },
  training: {
    heading: 'Ready to start?',
    text: 'Send us a message, or fill in the enrolment form and we will take it from there.',
    message: messages.general,
  },
  guide: {
    heading: 'Still have a question?',
    text: 'Ask us directly. When you are ready to register, use the enrolment form.',
    message: messages.question,
  },
}

function Footer({ page }: { page: PageId }) {
  const call = closing[page]
  const { addressLines, openingHours, phone, social } = business

  return (
    <footer data-actions className="on-navy relative overflow-hidden bg-navy text-cream">
      {call ? (
        <div className="relative">
          <svg
            viewBox="0 0 520 420"
            aria-hidden="true"
            className="absolute inset-y-0 -right-24 hidden h-full w-auto lg:block xl:right-0"
          >
            <path d="M120 -40C120 150 420 150 420 460" fill="none" stroke="#1D2B47" strokeWidth="104" />
            <path
              d="M120 -40C120 150 420 150 420 460"
              fill="none"
              stroke="#F09D34"
              strokeWidth="4"
              strokeDasharray="30 24"
            />
          </svg>
          <div className="wrap relative pb-16 pt-20 lg:pb-24 lg:pt-28">
            <h2 className="h2 max-w-[15em]">{call.heading}</h2>
            <p className="lead mt-5 max-w-xl text-cream/85">{call.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={call.message}>Message us</WhatsAppButton>
              <LinkButton href={pages.contact.path} look="outline-light">
                Enrolment form
              </LinkButton>
            </div>
          </div>
        </div>
      ) : null}

      <div className={`relative bg-navy ${call ? 'border-t border-cream/15' : ''}`}>
        <div className="wrap grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] lg:py-14">
          <div>
            <Mark className="h-11 w-11 text-navy-soft" />
            <p className="mt-4 font-display text-xl font-semibold">{business.name}</p>
            {page !== 'contact' ? (
              <>
                <address className="mt-2 not-italic leading-relaxed text-cream/85">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={business.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-1"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <NewTab />
                </a>
              </>
            ) : null}
          </div>

          <nav id="pages" aria-label="Footer">
            <h2 className="font-sans text-[0.95rem] font-bold text-orange">Pages</h2>
            <ul className="mt-2">
              {mainPages.map((id) => (
                <li key={id}>
                  <a
                    href={pages[id].path}
                    aria-current={id === page ? 'page' : undefined}
                    className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
                  >
                    {pages[id].name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {page !== 'contact' ? (
            <div>
              <h2 className="font-sans text-[0.95rem] font-bold text-orange">Talk to us</h2>
              <ul className="mt-2">
                <li>
                  <a href={callHref} className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline">
                    Call {phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappHref(messages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
                  >
                    WhatsApp
                    <NewTab />
                  </a>
                </li>
                {social.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
                    >
                      {link.label}
                      <NewTab />
                    </a>
                  </li>
                ))}
              </ul>
              {openingHours?.map((hours) => (
                <p key={hours.label} className="mt-2 text-cream/85">
                  {hours.label}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
