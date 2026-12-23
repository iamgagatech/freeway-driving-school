import type { ReactNode } from 'react'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { GoogleRating, NewTab } from '../components/ui'
import { business } from '../data/business'
import { reviews } from '../data/reviews'
import { pages } from '../pages'

const steps = [
  {
    title: 'Get in touch',
    text: 'Message us on WhatsApp, call, or use the enrolment form. One short message is enough.',
  },
  {
    title: 'Go through the details',
    text: 'Agree which programme suits you, then ask for the fee, the lesson times and the documents you need.',
  },
  {
    title: 'Register and book',
    text: 'Once everything is clear, complete your registration and set the date of your first lesson.',
  },
]

const haveReady = [
  'Manual, automatic, or not sure yet',
  'How much you have driven before',
  'The days and times that suit you',
  'When you would like to start',
]

const askFirst = [
  'The full fee, and what it covers',
  'How many lessons there are and how long each one lasts',
  'Which car you will learn in',
  'What happens if you miss a lesson',
  'Which documents to bring, and when',
]

const questions: { question: string; answer: ReactNode }[] = [
  {
    question: 'How much do lessons cost?',
    answer:
      'We confirm fees directly so the figure you hear is the current one. Send a message or call, say whether you want manual or automatic, and ask what the fee covers.',
  },
  {
    question: 'How long does the training take?',
    answer:
      'It depends on how much you have driven and how often you can come. Tell us both, then ask how many lessons we suggest and how long each one lasts.',
  },
  {
    question: 'I have never driven before. Can I start with you?',
    answer: 'Yes. Say so in your first message, so we know to begin with the basics.',
  },
  {
    question: 'Should I learn manual or automatic?',
    answer: (
      <>
        Learn in the kind of car you expect to drive most. If that has not been decided yet,{' '}
        <a href={pages.training.path} className="font-bold underline underline-offset-4">
          compare the two programmes
        </a>{' '}
        or ask us.
      </>
    ),
  },
  {
    question: 'Can I choose my lesson days?',
    answer:
      'Tell us which days and times suit you and we will say what is available. It helps to give more than one option.',
  },
  {
    question: 'What do I need to register?',
    answer:
      'Ask for the current list when you enquire: the documents to bring, what to pay and when. Having it before you travel saves a second trip.',
  },
  {
    question: 'Can I visit before I decide?',
    answer: 'Call or message first and agree a time, so that someone is free to see you when you arrive.',
  },
]

const sections = [
  { id: 'registration', label: 'Registration' },
  { id: 'questions', label: 'Questions' },
  { id: 'reviews', label: 'Reviews' },
]

export function LearnerGuide() {
  return (
    <>
      <section className="on-navy overflow-hidden bg-navy text-cream">
        <div className="wrap flex items-center justify-between gap-6 py-14 lg:py-20">
          <div>
            <h1 className="text-[clamp(2.6rem,1.7rem+4.4vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              Learner guide
            </h1>
            <p className="lead mt-6 max-w-xl text-cream/85">
              What to do before your first lesson, answers to common questions, and what past learners think of us.
            </p>
            <nav aria-label="On this page" className="mt-5">
              <ul className="flex flex-wrap gap-x-7">
                {sections.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <LearnerPlate className="hidden w-56 shrink-0 -rotate-6 md:block lg:mr-10 lg:w-64" />
        </div>
      </section>

      <section id="registration" aria-labelledby="registration-title" className="py-20 lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 id="registration-title" className="h2">
              Registering for lessons
            </h2>
            <ol className="mt-9 space-y-8">
              {steps.map(({ title, text }, index) => (
                <li key={title} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl font-semibold text-cream"
                  >
                    {index + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="h3">{title}</h3>
                    <p className="mt-2 max-w-md text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl bg-cream-paper p-7 shadow-card sm:p-10 lg:self-start">
            <Checklist title="Have ready for your first message" items={haveReady} />
            <hr className="my-8 border-navy/20" />
            <Checklist title="Ask us before you pay" items={askFirst} />
          </div>
        </div>
      </section>

      <section id="questions" aria-labelledby="questions-title" className="bg-cream-warm py-20 lg:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="questions-title" className="h2">
            Common questions
          </h2>
          <div className="border-t border-navy/20">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group border-b border-navy/20">
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-5 py-4 font-display text-[1.25rem] font-medium leading-snug tracking-[-0.012em] sm:text-[1.4rem]">
                  {question}
                  <ChevronDown
                    className="h-6 w-6 shrink-0 text-orange-deep transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-2xl pb-6 pr-10">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" aria-labelledby="reviews-title" className="py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="reviews-title" className="h2 max-w-[9em]">
              From our Google reviews
            </h2>
            <GoogleRating />
          </div>
          <div className="mt-12 grid gap-x-12 lg:mt-16 lg:grid-cols-3">
            {[reviews.andre, reviews.gbemisola, reviews.ushie].map(({ name, date, text }) => (
              <figure key={name} className="border-t border-navy/20 py-8">
                <blockquote className="font-display text-[1.3rem] leading-[1.45]">“{text}”</blockquote>
                <figcaption className="mt-4 font-semibold">
                  {name}
                  <span className="font-medium text-muted">, {date}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            href={business.maps.listing}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-4"
          >
            Read all reviews on Google
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <NewTab />
          </a>
        </div>
      </section>
    </>
  )
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h3 className="h3">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-1 h-5 w-5 shrink-0 text-orange-deep" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </>
  )
}

function LearnerPlate({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className}>
      <rect width="200" height="200" rx="14" fill="#F6F1E7" />
      <path d="M62 38h30v98h50v26H62Z" fill="#D9582C" />
      <circle cx="100" cy="16" r="5" fill="#121E33" />
      <circle cx="100" cy="184" r="5" fill="#121E33" />
    </svg>
  )
}
