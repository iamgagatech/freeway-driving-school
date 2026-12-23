import { ArrowUpRight } from 'lucide-react'
import { ArrowLink, GoogleRating, NewTab } from '../components/ui'
import { business } from '../data/business'
import { extract, reviews } from '../data/reviews'
import { pages } from '../pages'

const themes = [
  {
    title: 'Patient instructors',
    text: 'Learners come back to this again and again. Mistakes are part of learning, and nobody drives well while they are being rushed.',
    review: reviews.chukie,
    words: 'the instructors are patient with their student and very professional when it comes to road use.',
  },
  {
    title: 'A helpful front desk',
    text: 'More than one learner has used their review to thank the secretary.',
    review: reviews.gbemisola,
    words: 'I love the secretary, the lady is so good at what she does.',
  },
  {
    title: 'Help with a full diary',
    text: 'Tell us when you work or study, and ask what can be arranged around it.',
    review: reviews.andre,
    words: 'always making sure you never miss your schedule and open to amendment to fit in any busy schedules.',
  },
]

export function About() {
  return (
    <>
      <section className="on-navy overflow-hidden bg-navy text-cream">
        <div className="wrap pb-6 pt-14 lg:pb-0 lg:pt-20">
          <h1 className="max-w-[13em] text-[clamp(2.6rem,1.7rem+4.4vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            A driving school on Addo&nbsp;Road, Ajah
          </h1>
          <p className="lead mt-6 max-w-2xl text-cream/85">
            Freeway teaches manual and automatic driving from Praise Plaza, at Skido Bus Stop. We work with people who have
            never driven and with people who want to drive better.
          </p>
        </div>
        <img
          src="/images/street.svg"
          width={1800}
          height={440}
          alt="Illustration of a Lagos street in the evening, with a shopping plaza, palm trees, a yellow danfo and a learner's car carrying an L board."
          className="block h-56 w-full object-cover object-[42%_100%] sm:h-72 lg:h-auto lg:max-h-[27rem]"
        />
      </section>

      <section aria-labelledby="start" className="py-20 lg:py-28">
        <div className="wrap grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 id="start" className="h2 max-w-[11em]">
            You start from where you are
          </h2>
          <div className="lead space-y-5">
            <p>
              You may never have held a steering wheel. You may already have a licence but not much confidence. Either
              way, tell us honestly where you are starting and we will suggest the right lessons.
            </p>
            <p>
              You can learn in a manual or an automatic car. Choose the kind you expect to drive every day. If you are torn
              between the two, we can talk it through.
            </p>
            <ArrowLink href={pages.training.path}>Compare the two programmes</ArrowLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="notice" className="bg-cream-warm py-20 lg:py-28">
        <div className="wrap">
          <h2 id="notice" className="h2">
            What learners notice
          </h2>
          <div className="mt-10 lg:mt-14">
            {themes.map(({ title, text, review, words }) => (
              <div key={title} className="grid gap-5 border-t border-navy/20 py-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-12">
                <div>
                  <h3 className="h3">{title}</h3>
                  <p className="mt-3 max-w-md text-muted">{text}</p>
                </div>
                <figure className="border-l-[3px] border-orange pl-5 lg:pl-7">
                  <blockquote className="font-display text-[1.3rem] leading-[1.42] lg:text-[1.6rem] lg:leading-[1.38]">
                    “{extract(review, words)}”
                  </blockquote>
                  <figcaption className="mt-3 font-semibold">
                    {review.name}
                    <span className="font-medium text-muted">, Google review, {review.date}</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-8 border-t border-navy/20 pt-10 sm:flex-row sm:items-end sm:justify-between">
            <GoogleRating />
            <a href={business.maps.listing} target="_blank" rel="noopener noreferrer" className="link">
              See our Google listing
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <NewTab />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
