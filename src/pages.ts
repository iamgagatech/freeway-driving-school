import { business } from './data/business'

export type PageId = 'home' | 'about' | 'training' | 'guide' | 'contact' | 'notFound'

interface PageInfo {
  path: string
  /** Short label for the header. */
  nav: string
  /** Full label for the footer and mobile menu. */
  name: string
  title: string
  description: string
}

const { phone, googleRating } = business

export const pages: Record<PageId, PageInfo> = {
  home: {
    path: '/',
    nav: 'Home',
    name: 'Home',
    title: 'Freeway Driving School | Driving lessons in Ajah, Lagos',
    description: `Learn to drive in a manual or automatic car with Freeway Driving School, Addo Road, Ajah. Rated ${googleRating.score}/5 by ${googleRating.reviews} Google reviewers. Ask on WhatsApp.`,
  },
  about: {
    path: '/about',
    nav: 'About',
    name: 'About Freeway',
    title: 'About Freeway | Driving school on Addo Road, Ajah',
    description:
      'Freeway Driving School teaches manual and automatic driving from Praise Plaza on Addo Road, Ajah. See what learners say about our instructors and front desk.',
  },
  training: {
    path: '/training',
    nav: 'Training',
    name: 'Training Programmes',
    title: 'Manual and automatic driving lessons in Ajah | Freeway',
    description:
      'Compare manual and automatic driving lessons at Freeway Driving School in Ajah, decide which one suits you, and ask for current fees and lesson times.',
  },
  guide: {
    path: '/learner-guide',
    nav: 'Learner Guide',
    name: 'Learner Guide',
    title: 'Learner guide: registration, questions and reviews | Freeway',
    description:
      'How to register at Freeway Driving School in Ajah, what to ask before you pay, answers to common questions, and Google reviews from past learners.',
  },
  contact: {
    path: '/contact',
    nav: 'Contact',
    name: 'Contact and Enrolment',
    title: 'Contact and enrolment | Freeway Driving School, Ajah',
    description: `Enrol or ask a question by form, WhatsApp or phone on ${phone.display}. Get directions to Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos.`,
  },
  notFound: {
    path: '/404',
    nav: 'Page not found',
    name: 'Page not found',
    title: 'Page not found | Freeway Driving School',
    description: 'This page does not exist. Find driving lessons, the learner guide and contact details for Freeway Driving School in Ajah, Lagos.',
  },
}

export const mainPages = ['home', 'about', 'training', 'guide', 'contact'] as const satisfies readonly PageId[]
