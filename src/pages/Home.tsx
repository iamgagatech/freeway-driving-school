import { ArrowRight, Star } from 'lucide-react'
import { AutomaticGate, ManualGate } from '../components/Gears'
import { ArrowLink, GoogleRating, LinkButton, WhatsAppButton } from '../components/ui'
import { business, messages } from '../data/business'
import { extract, reviews } from '../data/reviews'
import { pages } from '../pages'

const programmes = [
  {
    id: 'manual',
    name: 'Manual',
    text: 'You work the clutch and choose each gear. It takes more practice, and it prepares you for almost any car.',
    Gate: ManualGate,
  },
  {
    id: 'automatic',
    name: 'Automatic',
    text: 'The car changes gear for you, so your attention can go to steering, speed and the road.',
    Gate: AutomaticGate,
  },
]

const steps = [
  {
    title: 'Send us a message',
    text: 'Say whether you want manual or automatic, how much you have driven and which days suit you.',
  },
  {
    title: 'Get the details',
    text: 'Ask for the current fee, the lesson times and what to bring when you register.',
  },
  {
    title: 'Book your first lesson',
    text: 'Register once you are happy with the plan, and agree the day you start.',
  },
]

export function Home() {
  const { score, reviews: count } = business.googleRating

  return (
    <>
      <section className="on-navy relative isolate overflow-hidden bg-navy text-cream">
        <div className="wrap lg:flex lg:min-h-[min(52rem,calc(100svh-4.625rem))] lg:items-center">
          <div className="relative z-10 pt-12 sm:pt-16 lg:w-[52%] lg:py-20 short:py-8">
            <p className="flex items-center gap-3 text-[0.95rem] font-semibold text-orange">
              <span aria-hidden="true" className="h-[3px] w-8 rounded-full bg-orange" />
              Praise Plaza, Addo Road, Ajah
            </p>
            <h1 className="mt-5 font-semibold tracking-[-0.045em]">
              <span className="block text-[clamp(3.5rem,16.5vw,5rem)] leading-[0.95] lg:text-[5.5rem] xl:text-[6.25rem] short:text-[4.75rem]">
                Freeway
              </span>{' '}
              <span className="mt-[0.16em] block text-[clamp(2.55rem,11.6vw,3.6rem)] leading-[1.02] lg:text-[4rem] xl:text-[4.5rem] short:text-[3.45rem]">
                Driving School
              </span>
            </h1>
            <p className="mt-6 font-display text-[1.6rem] font-medium italic leading-[1.25] tracking-[-0.02em] text-orange lg:text-[2.1rem] short:mt-4 short:text-[1.8rem]">
              <span className="block">Learn with confidence.</span> <span className="block">Drive with responsibility.</span>
            </p>
            <p className="lead mt-5 max-w-[34rem] text-cream/85 short:mt-4">
              Manual and automatic driving lessons in Ajah, Lagos. Tell us how much driving you have done and we will
              help you choose where to start.
            </p>
            <div data-actions className="mt-8 flex flex-col gap-3 sm:flex-row short:mt-6">
              <WhatsAppButton message={messages.general}>Ask about lessons</WhatsAppButton>
              <LinkButton href={pages.training.path} look="outline-light">
                See training programmes
              </LinkButton>
            </div>
            <a
              href={`${pages.guide.path}#reviews`}
              className="mt-6 inline-flex min-h-11 items-center gap-2.5 font-semibold underline short:mt-4 decoration-cream/40 underline-offset-[0.35em] hover:decoration-orange"
            >
              <Star className="h-5 w-5 shrink-0 fill-orange text-orange" aria-hidden="true" />
              {score} out of 5 from {count} Google reviews
            </a>
          </div>
        </div>
        <img
          src="/images/road-ahead.svg"
          width={1000}
          height={1000}
          alt="Illustration of the view from the driver's seat: a Lagos street at dusk, with a yellow danfo coming the other way and a 50 kilometre an hour sign on the right."
          {...{ fetchpriority: 'high' }}
          className="hero-scene -mt-6 lg:mt-0"
        />
      </section>

      <section aria-labelledby="programmes" className="py-20 lg:py-28">
        <div className="wrap">
          <h2 id="programmes" className="h2">
            Manual or automatic?
          </h2>
          <p className="lead mt-5 max-w-2xl text-muted">
            We teach both. If you are not sure which to pick, start with the kind of car you expect to drive most.
          </p>
          <div className="mt-10 grid overflow-hidden rounded-3xl bg-cream-paper shadow-card lg:mt-14 lg:grid-cols-2">
            {programmes.map(({ id, name, text, Gate }, index) => (
              <a
                key={id}
                href={`${pages.training.path}#${id}`}
                className={`group flex items-center justify-between gap-4 p-6 sm:p-10 lg:gap-10 lg:p-12 ${index ? 'lane-line' : ''}`}
              >
                <span className="max-w-xs self-start">
                  <span className="block font-display text-[1.9rem] font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
                    {name}
                  </span>
                  <span className="mt-3 block text-muted">{text}</span>
                  <span className="link mt-3">
                    {name} lessons
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </span>
                </span>
                <Gate className="w-[5.5rem] shrink-0 min-[400px]:w-28 sm:w-40 xl:w-44" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="learners" className="bg-cream-warm py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_auto] lg:gap-24">
          <div className="max-w-[52rem]">
            <h2 id="learners" className="font-sans text-base font-bold text-orange-deep">
              What learners say
            </h2>
            <figure className="mt-5">
              <blockquote className="font-display text-[clamp(2rem,1.35rem+2.9vw,3.6rem)] leading-[1.14] tracking-[-0.03em]">
                “{extract(reviews.esan, 'Amazing team! The teachers are so patient and professional.')}”
              </blockquote>
              <figcaption className="mt-6 font-semibold">
                {reviews.esan.name}
                <span className="block font-medium text-muted">Google review, {reviews.esan.date}</span>
              </figcaption>
            </figure>
          </div>
          <div className="border-t border-navy/20 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-1">
            <GoogleRating />
            <div className="mt-3">
              <ArrowLink href={`${pages.guide.path}#reviews`}>Read more reviews</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="enrolling" className="overflow-hidden py-20 lg:py-28">
        <div className="wrap">
          <h2 id="enrolling" className="h2">
            How to enrol
          </h2>
          <ol className="road-steps mt-10 lg:mt-14">
            {steps.map(({ title, text }, index) => (
              <li key={title} className="flex gap-6 md:block">
                <span
                  aria-hidden="true"
                  className="relative ml-1 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream font-display text-xl font-semibold md:ml-2 md:mt-2"
                >
                  {index + 1}
                </span>
                <div className="pt-1.5 md:pt-9">
                  <h3 className="h3">{title}</h3>
                  <p className="mt-2.5 max-w-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 lg:mt-12">
            <ArrowLink href={`${pages.guide.path}#registration`}>What to prepare before you register</ArrowLink>
          </div>
        </div>
      </section>
    </>
  )
}
