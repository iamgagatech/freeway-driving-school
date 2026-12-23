import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { CallButton, LinkButton, NewTab, WhatsAppButton, WhatsAppIcon } from '../components/ui'
import { messages, whatsappHref } from '../data/business'
import { pages } from '../pages'

const comparison = [
  ['Pedals', 'Clutch, brake and accelerator', 'Brake and accelerator'],
  ['Changing gear', 'You choose every gear', 'The car does it for you'],
  ['Moving off', 'Balance the clutch and accelerator', 'Release the brake, then accelerate gently'],
  ['In a go-slow', 'Your left foot works hard', 'Easier on your feet'],
  ['Afterwards', 'You can move to an automatic quickly', 'You would need clutch practice before driving a manual'],
]

const startingPoints = [
  { text: 'I have never driven', message: messages.neverDriven },
  { text: 'I have driven a little', message: messages.drivenALittle },
  { text: 'I am coming back after a break', message: messages.returning },
]

export function Training() {
  return (
    <>
      <section className="on-navy overflow-hidden bg-navy text-cream">
        <div className="wrap grid items-end gap-x-12 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div className="lg:pb-20">
            <h1 className="text-[clamp(2.6rem,1.7rem+4.4vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Training programmes
            </h1>
            <p className="lead mt-6 max-w-xl text-cream/85">
              We teach manual and automatic driving. The roads, the signs and the rules are the same. What changes is how
              much you do with your hands and feet.
            </p>
          </div>
          <Fork />
        </div>
      </section>

      <Programme
        id="manual"
        name="Manual"
        intro="A manual car has a clutch pedal and a gear lever, and you decide when to change gear. The first few hours can feel like a lot at once: clutch, gears, mirrors, road. With practice it becomes one movement."
        fits={[
          'The car, van or bus you will drive is manual',
          'You want to be able to drive almost anything',
          'You are happy to spend longer on the basics',
        ]}
        image="/images/manual.svg"
        alt="Illustration of a manual car from the driver's seat: clutch, brake and accelerator pedals, and a gear lever marked one to five and reverse."
        message={messages.manual}
      />
      <Programme
        id="automatic"
        name="Automatic"
        intro="An automatic car has no clutch. You select drive and the car changes gear by itself, which leaves you free to concentrate on steering, speed and what other drivers are doing."
        fits={[
          'The car you will drive is automatic',
          'You want fewer things to manage while you learn',
          'Most of your driving will be in traffic',
        ]}
        image="/images/automatic.svg"
        alt="Illustration of an automatic car from the driver's seat: a brake and an accelerator pedal only, and a selector marked P, R, N and D."
        message={messages.automatic}
        flipped
      />

      <section aria-labelledby="compare" className="py-20 lg:py-28">
        <div className="wrap">
          <h2 id="compare" className="h2">
            Side by side
          </h2>
          <table className="mt-10 w-full table-fixed border-collapse text-left align-top lg:mt-14 [&_td]:pl-0 [&_th]:pl-0">
            <caption className="sr-only">How manual and automatic driving compare</caption>
            <thead>
              <tr className="font-display text-xl font-semibold sm:text-2xl">
                <td className="hidden w-1/4 sm:table-cell" />
                <th scope="col" className="pb-4 pr-4 font-semibold">
                  Manual
                </th>
                <th scope="col" className="pb-4 font-semibold">
                  Automatic
                </th>
              </tr>
            </thead>
            {comparison.map(([aspect, manual, automatic]) => (
              <tbody key={aspect} className="border-t border-navy/20">
                <tr className="sm:hidden">
                  <th scope="rowgroup" colSpan={2} className="pt-4 text-[0.95rem] font-bold text-orange-deep">
                    {aspect}
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="hidden py-5 pr-4 font-bold sm:table-cell">
                    {aspect}
                  </th>
                  <td className="pb-4 pr-4 pt-1 align-top leading-snug sm:py-5 sm:leading-relaxed">{manual}</td>
                  <td className="pb-4 pt-1 align-top leading-snug sm:py-5 sm:leading-relaxed">{automatic}</td>
                </tr>
              </tbody>
            ))}
          </table>
        </div>
      </section>

      <section className="bg-cream-warm py-20 lg:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="h2">Not sure which to choose?</h2>
            <p className="lead mt-5 max-w-lg text-muted">
              Pick the line that sounds like you. It opens a WhatsApp message you can edit before you send it.
            </p>
            <ul className="mt-7">
              {startingPoints.map(({ text, message }) => (
                <li key={text} className="border-t border-navy/20 last:border-b">
                  <a
                    href={whatsappHref(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[4.25rem] items-center gap-4 py-3 font-display text-[1.3rem] font-medium leading-snug tracking-[-0.015em] sm:text-2xl"
                  >
                    <WhatsAppIcon className="h-6 w-6 text-orange-deep" />
                    <span className="underline-offset-4 group-hover:underline">{text}</span>
                    <NewTab />
                    <ArrowRight className="ml-auto h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">Fees and lesson times</h2>
            <p className="lead mt-5 max-w-lg text-muted">
              We confirm these directly so you always hear the current figure. Ask how long the course takes and what the
              fee covers before you register.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton message={messages.fees} look="navy">
                Ask for current fees
              </WhatsAppButton>
              <CallButton>Call us</CallButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

interface ProgrammeProps {
  id: string
  name: string
  intro: string
  fits: string[]
  image: string
  alt: string
  message: string
  flipped?: boolean
}

function Programme({ id, name, intro, fits, image, alt, message, flipped = false }: ProgrammeProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-16 lg:py-24 ${flipped ? 'bg-cream-warm' : ''}`}
    >
      <div
        className={`wrap grid items-center gap-9 lg:gap-16 xl:gap-20 ${
          flipped ? 'lg:grid-cols-[1.1fr_1fr]' : 'lg:grid-cols-[1fr_1.1fr]'
        }`}
      >
        <img
          src={image}
          alt={alt}
          width={800}
          height={600}
          loading="lazy"
          className={`h-auto w-full rounded-3xl ${flipped ? 'lg:order-2' : ''}`}
        />
        <div className="max-w-xl">
          <h2 id={`${id}-title`} className="h2">
            {name}
          </h2>
          <p className="lead mt-5">{intro}</p>
          <h3 className="mt-8 font-sans text-base font-bold">Choose {name.toLowerCase()} if</h3>
          <ul className="mt-3 space-y-2.5">
            {fits.map((fit) => (
              <li key={fit} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-orange-deep" aria-hidden="true" />
                {fit}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton message={message} look="navy">
              Ask about {name.toLowerCase()}
            </WhatsAppButton>
            <LinkButton href={`${pages.contact.path}?programme=${id}#enrol`}>Enrol for {name.toLowerCase()}</LinkButton>
          </div>
        </div>
      </div>
    </section>
  )
}

/** One road, two directions. The signs are the page's jump links. */
function Fork() {
  const left = 'M230 400V270C230 170 92 176 92 40'
  const right = 'M230 400V270C230 170 368 176 368 40'
  const sign =
    'absolute top-0 inline-flex min-h-12 items-center gap-2 rounded-lg bg-cream px-4 font-bold text-navy ring-2 ring-inset ring-navy/80 hover:bg-orange'

  return (
    <nav aria-label="Programmes on this page" className="relative mx-auto mt-10 w-full max-w-[28rem] lg:mt-0">
      <svg viewBox="0 0 460 340" aria-hidden="true" className="block w-full">
        <g fill="none" stroke="#1D2B47" strokeWidth="84">
          <path d={left} />
          <path d={right} />
        </g>
        {/* The centre line stops at the junction and picks up again once the two roads separate. */}
        <g fill="none" stroke="#F09D34" strokeWidth="4" strokeDasharray="24 20">
          <path d="M230 340V254" />
          <path d="M191 193C150 157 92 128 92 40" />
          <path d="M269 193C310 157 368 128 368 40" />
        </g>
      </svg>
      <a href="#manual" className={`${sign} left-[20%] -translate-x-1/2`}>
        Manual
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
      <a href="#automatic" className={`${sign} left-[80%] -translate-x-1/2`}>
        Automatic
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </nav>
  )
}
