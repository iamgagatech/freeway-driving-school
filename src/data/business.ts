// ⚠️ CONTENT: Personalization swap-file for Freeway Driving School.
// Every editable business claim, label, link, prompt and message lives in this file.
// Only dossier-verified facts appear as claims. [COLLECT FROM OWNER] marks intentional content slots.

export const whatsappDigits = '2348063792941'; // ⚠️ CONTENT: WhatsApp number without +, spaces or leading zero (verified phone number)

export const whatsappUrl = (message: string): string =>
  `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`; // ⚠️ CONTENT: WhatsApp deeplink format

export const phoneHref = `tel:+${whatsappDigits}`; // ⚠️ CONTENT: Click-to-call link from verified phone number

export interface EnquiryFormValues {
  name: string;
  interest: string;
  experience: string;
  timing: string;
  notes: string;
}

export const business = {
  identity: {
    name: 'Freeway Driving School', // ⚠️ CONTENT: Verified business name
    shortName: 'Freeway', // ⚠️ CONTENT: Short display name
    subline: 'Driving School · Ajah', // ⚠️ CONTENT: Wordmark descriptor using verified location
    tagline: 'Learn with confidence. Drive with responsibility.', // ⚠️ CONTENT: Dossier hero line
    city: 'Ajah, Lagos', // ⚠️ CONTENT: Verified operating city and state
    instagramHandle: '@freewaydriving', // ⚠️ CONTENT: Verified Instagram handle
    instagramUrl: 'https://www.instagram.com/freewaydriving/', // ⚠️ CONTENT: Profile URL for verified handle
  },

  labels: {
    skipLink: 'Skip to main content', // ⚠️ CONTENT: Accessibility link label
    menuOpen: 'Open navigation menu', // ⚠️ CONTENT: Accessible menu label
    menuClose: 'Close navigation menu', // ⚠️ CONTENT: Accessible menu label
    menuButton: 'Menu', // ⚠️ CONTENT: Mobile menu button label
    headerNavLabel: 'Main navigation', // ⚠️ CONTENT: Accessible navigation landmark label
    headerCtaLabel: 'WhatsApp', // ⚠️ CONTENT: Compact header CTA
    headerCtaMessage: 'Hello Freeway Driving School, I would like to enquire about driving lessons.', // ⚠️ CONTENT: Prefilled WhatsApp enquiry
    photoPlaceholderTag: 'PHOTO PLACEHOLDER', // ⚠️ CONTENT: Honest badge on visual reference photos
    portraitPlaceholderTag: 'PORTRAIT SLOT', // ⚠️ CONTENT: Honest badge on instructor portrait placeholders
    idealLabel: 'Ideal size', // ⚠️ CONTENT: Photo specification caption label
    sourceLabel: 'Source hint', // ⚠️ CONTENT: Photo source caption label
    collectTag: '[COLLECT FROM OWNER]', // ⚠️ CONTENT: Explicit content-collection marker requested in brief
    reviewThemeTag: 'Genuine review theme', // ⚠️ CONTENT: Label ensuring themes are not mistaken for direct quotes
    verifiedFactTag: 'Confirmed detail', // ⚠️ CONTENT: Label for confirmed business facts
    externalLinkNote: 'opens in a new tab', // ⚠️ CONTENT: Screen-reader context for external links
    backToTop: 'Back to top', // ⚠️ CONTENT: Footer utility link label
    mobileBarLabel: 'Quick WhatsApp enquiry for Freeway', // ⚠️ CONTENT: Accessible label for mobile contact bar
    floatingWhatsAppLabel: 'Enquire on WhatsApp', // ⚠️ CONTENT: Floating WhatsApp label
  },

  nav: {
    links: [
      { label: 'Training', href: '#training' }, // ⚠️ CONTENT: Nav label and section anchor
      { label: 'Why Freeway', href: '#why-freeway' }, // ⚠️ CONTENT: Nav label and section anchor
      { label: 'Reviews', href: '#reviews' }, // ⚠️ CONTENT: Nav label and section anchor
      { label: 'How to start', href: '#process' }, // ⚠️ CONTENT: Nav label and section anchor
      { label: 'FAQs', href: '#faq' }, // ⚠️ CONTENT: Nav label and section anchor
      { label: 'Find us', href: '#location' }, // ⚠️ CONTENT: Nav label and section anchor
    ],
  },

  contact: {
    phoneDisplay: '+234 806 379 2941', // ⚠️ CONTENT: Verified phone number formatted for reading
    phoneE164: '+2348063792941', // ⚠️ CONTENT: Verified phone number in international format
    whatsappDisplay: 'WhatsApp: +234 806 379 2941', // ⚠️ CONTENT: Direct WhatsApp number label
    addressFull: 'Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos, Nigeria', // ⚠️ CONTENT: Full dossier location
    addressStreet: 'Praise Plaza, Skido Bus Stop, Addo Road', // ⚠️ CONTENT: Street and landmark line
    addressArea: 'Ajah, Lagos', // ⚠️ CONTENT: Locality and state
    addressShort: 'Praise Plaza · Skido Bus Stop · Ajah', // ⚠️ CONTENT: Compact hero location proof
    hoursLabel: 'Opening hours', // ⚠️ CONTENT: Label for unconfirmed opening hours
    hoursValue: 'Confirm on WhatsApp before visiting', // ⚠️ CONTENT: Honest non-claim about unconfirmed hours
    hoursNote: 'Opening hours are not supplied in the verified dossier — message the team before you set out.', // ⚠️ CONTENT: Honest hours explanation
    mapsEmbedUrl: 'https://www.google.com/maps?q=Praise%20Plaza%2C%20Skido%20Bus%20Stop%2C%20Addo%20Road%2C%20Ajah%2C%20Lagos%2C%20Nigeria&output=embed', // ⚠️ CONTENT: Keyless Google Maps embed query for verified address
    mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Freeway%20Driving%20School%2C%20Praise%20Plaza%2C%20Skido%20Bus%20Stop%2C%20Addo%20Road%2C%20Ajah%2C%20Lagos', // ⚠️ CONTENT: Google Maps search link for business and verified address
    mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Praise%20Plaza%2C%20Skido%20Bus%20Stop%2C%20Addo%20Road%2C%20Ajah%2C%20Lagos%2C%20Nigeria', // ⚠️ CONTENT: Google Maps directions destination link
    googleReviewsSearchUrl: 'https://www.google.com/search?q=Freeway%20Driving%20School%20Praise%20Plaza%20Ajah%20reviews', // ⚠️ CONTENT: Search link to find live Google listing for review verification
  },

  hero: {
    eyebrow: 'Ajah, Lagos · Praise Plaza, Addo Road', // ⚠️ CONTENT: Location-first hero eyebrow
    titleTop: 'Freeway', // ⚠️ CONTENT: Business name first line (part of sole H1)
    titleBottom: 'Driving School', // ⚠️ CONTENT: Business name second line (part of sole H1)
    tagline: 'Learn with confidence. Drive with responsibility.', // ⚠️ CONTENT: Exact dossier hero proposition
    description: 'Driving lessons in Ajah with manual and automatic vehicles advertised — and real customer feedback about patient instructors, friendly administration and building confidence.', // ⚠️ CONTENT: Fact-grounded supporting summary
    primaryCtaLabel: 'Enquire About Lessons', // ⚠️ CONTENT: Exact dossier primary CTA
    primaryCtaMessage: 'Hello Freeway Driving School, I would like to enquire about lessons. Please share your current manual and automatic options, fees and available times.', // ⚠️ CONTENT: Primary CTA WhatsApp message
    secondaryCtaLabel: 'Explore Training Options', // ⚠️ CONTENT: Exact dossier secondary CTA label
    secondaryCtaMessage: 'Hello Freeway Driving School, please help me explore your training options. I would like to know what is currently available and how to choose between manual and automatic.', // ⚠️ CONTENT: Secondary CTA WhatsApp message so every styled CTA converts through WhatsApp
    anchorLinkLabel: 'Compare manual & automatic on this page', // ⚠️ CONTENT: Plain in-page navigation link under CTAs
    anchorLinkHref: '#training', // ⚠️ CONTENT: In-page training anchor
    ratingValue: '4.8/5', // ⚠️ CONTENT: Supplied Google rating snapshot — verify live before launch
    ratingCountPhrase: 'Rated by 241 Google reviewers', // ⚠️ CONTENT: Verifiable phrasing using supplied review count
    ratingSnapshotNote: 'Rating snapshot supplied for this preview · verify live before launch', // ⚠️ CONTENT: Transparent snapshot qualification
    locationKicker: 'Find us in Ajah', // ⚠️ CONTENT: Hero location card heading label
    locationValue: 'Praise Plaza, Skido Bus Stop', // ⚠️ CONTENT: Verified street and landmark
    locationSubline: 'Addo Road · Lagos', // ⚠️ CONTENT: Verified road and state
    transmissionPill: 'Manual & automatic vehicles advertised', // ⚠️ CONTENT: Exact verified offering
    mapLinkLabel: 'Ajah on Google Maps', // ⚠️ CONTENT: Self-contained link text whose visible label matches purpose
    image: {
      src: '/images/hero-lesson-placeholder-1200.webp', // ⚠️ CONTENT: Replace with approved real Freeway lesson photograph path
      srcSet: '/images/hero-lesson-placeholder-800.webp 800w, /images/hero-lesson-placeholder-1200.webp 1200w', // ⚠️ CONTENT: Responsive image candidates for real replacement too
      sizes: '(max-width: 1023px) 92vw, 46vw', // ⚠️ CONTENT: Responsive image size hint
      width: 1200,
      height: 1006,
      alt: 'Visual reference placeholder showing an instructor calmly explaining to a learner at the wheel — replace with an approved Freeway instructor and student photograph.', // ⚠️ CONTENT: Honest alt text — does not misrepresent generated reference as real Freeway people
      slotTitle: 'Replace with a real Freeway lesson moment', // ⚠️ CONTENT: Placeholder caption title
      idealDimensions: '1200 × 1000px', // ⚠️ CONTENT: Ideal hero photo dimensions
      sourceHint: 'their IG grid, first 6 posts (with permission) — or a fresh owner-approved shot inside a Freeway training car', // ⚠️ CONTENT: Requested source hint
      direction: 'Direction: instructor and learner relaxed together inside an actual Freeway car; natural daylight, no stock posing.', // ⚠️ CONTENT: Art direction note for owner swap
    },
  },

  trust: {
    ariaLabel: 'Freeway at a glance', // ⚠️ CONTENT: Accessible trust section label
    items: [
      {
        value: '4.8/5', // ⚠️ CONTENT: Supplied rating — verify before launch
        label: 'Rated by 241 Google reviewers', // ⚠️ CONTENT: Required verifiable review phrasing
        detail: 'Supplied Google snapshot', // ⚠️ CONTENT: Source qualification
      },
      {
        value: 'Manual & automatic', // ⚠️ CONTENT: Verified vehicle types advertised
        label: 'Vehicles advertised', // ⚠️ CONTENT: Verified qualifier
        detail: 'Ask which suits you', // ⚠️ CONTENT: Helpful enquiry prompt, not a claim
      },
      {
        value: 'Ajah, Lagos', // ⚠️ CONTENT: Verified city
        label: 'Praise Plaza, Skido Bus Stop', // ⚠️ CONTENT: Verified landmark location
        detail: 'Along Addo Road', // ⚠️ CONTENT: Verified road
      },
      {
        value: 'Direct on WhatsApp', // ⚠️ CONTENT: Direct messaging channel to published phone number
        label: '+234 806 379 2941', // ⚠️ CONTENT: Verified phone number
        detail: 'Enquire or check Instagram @freewaydriving', // ⚠️ CONTENT: Verified social handle mention
      },
    ],
    note: 'Review figure and rating are supplied snapshot values — re-check the live Google Business Profile before public launch.', // ⚠️ CONTENT: Verification transparency note
  },

  training: {
    id: 'training', // ⚠️ CONTENT: Section anchor id
    kicker: 'Training options', // ⚠️ CONTENT: Section eyebrow
    heading: 'Manual or automatic. Start with the option that fits you.', // ⚠️ CONTENT: Programme section heading
    intro: 'Manual and automatic vehicles are advertised at Freeway Driving School. Use WhatsApp to confirm current course names, package contents, prices, duration and lesson times before you register.', // ⚠️ CONTENT: Only verified programme types claimed
    confirmLabel: 'Confirm with the team:', // ⚠️ CONTENT: Label introducing questions — not package inclusions
    feePromptLabel: 'Current fees', // ⚠️ CONTENT: Price label without inventing an amount
    feePromptValue: 'Request today’s confirmed price', // ⚠️ CONTENT: Honest alternative to a made-up fee
    cards: [
      {
        number: '01', // ⚠️ CONTENT: Visual card index only
        badge: 'Manual vehicles advertised', // ⚠️ CONTENT: Dossier-verified transmission type
        title: 'Manual', // ⚠️ CONTENT: Manual training option title
        description: 'For learners who want to ask about driving with manual gears — from first-time lessons to their specific experience level.', // ⚠️ CONTENT: Framed around enquiry, not unverified syllabus promises
        questions: [ // ⚠️ CONTENT: Suggested questions to confirm with staff, not promised curriculum
          'Official course or package name', // ⚠️ CONTENT: Detail to confirm
          'Fees, lesson length and total duration', // ⚠️ CONTENT: Detail to confirm
          'Training vehicle, schedule and registration steps', // ⚠️ CONTENT: Detail to confirm
        ],
        ctaLabel: 'Ask About Manual Lessons', // ⚠️ CONTENT: Manual card CTA label
        ctaMessage: 'Hello Freeway Driving School, please send me details of your current manual driving lessons — official package name, fees, duration, requirements and available times.', // ⚠️ CONTENT: Tailored manual enquiry
        image: {
          src: '/images/manual-controls-placeholder.webp', // ⚠️ CONTENT: Replace with real Freeway manual car detail photo path
          width: 840,
          height: 628,
          alt: 'Visual reference placeholder showing manual gear controls — replace with a real photo of a Freeway manual training vehicle.', // ⚠️ CONTENT: Honest image description
          slotTitle: 'Show your actual manual training car', // ⚠️ CONTENT: Placeholder caption title
          idealDimensions: '840 × 630px', // ⚠️ CONTENT: Ideal programme image size
          sourceHint: 'owner photo of Freeway’s real manual vehicle gear area (or their IG grid, first 6 posts if it shows the car)', // ⚠️ CONTENT: Source guidance for real image
        },
      },
      {
        number: '02', // ⚠️ CONTENT: Visual card index only
        badge: 'Automatic vehicles advertised', // ⚠️ CONTENT: Dossier-verified transmission type
        title: 'Automatic', // ⚠️ CONTENT: Automatic training option title
        description: 'Prefer automatic? Ask Freeway what is currently available for your level, what the training covers and when sessions can be scheduled.', // ⚠️ CONTENT: Fact-safe offering description
        questions: [ // ⚠️ CONTENT: Questions to confirm with staff, not unverified inclusions
          'Current automatic course or package name', // ⚠️ CONTENT: Detail to confirm
          'Fees, lesson length and total duration', // ⚠️ CONTENT: Detail to confirm
          'Training vehicle, schedule and registration steps', // ⚠️ CONTENT: Detail to confirm
        ],
        ctaLabel: 'Ask About Automatic Lessons', // ⚠️ CONTENT: Automatic card CTA label
        ctaMessage: 'Hello Freeway Driving School, please send me details of your current automatic driving lessons — official package name, fees, duration, requirements and available times.', // ⚠️ CONTENT: Tailored automatic enquiry
        image: {
          src: '/images/automatic-controls-placeholder.webp', // ⚠️ CONTENT: Replace with real Freeway automatic car detail photo path
          width: 840,
          height: 628,
          alt: 'Visual reference placeholder showing automatic gear controls — replace with a real photo of a Freeway automatic training vehicle.', // ⚠️ CONTENT: Honest image description
          slotTitle: 'Show your actual automatic training car', // ⚠️ CONTENT: Placeholder caption title
          idealDimensions: '840 × 630px', // ⚠️ CONTENT: Ideal programme image size
          sourceHint: 'owner photo of Freeway’s real automatic vehicle interior (or their IG grid, first 6 posts if it shows the car)', // ⚠️ CONTENT: Source guidance for real image
        },
      },
    ],
    chooser: {
      kicker: 'Not sure which to choose?', // ⚠️ CONTENT: Guidance card kicker — not a third course
      heading: 'Tell us your experience. Let’s ask the team with you.', // ⚠️ CONTENT: Helpful enquiry prompt
      body: 'First-time driver, nervous learner, busy professional or returning after a break — send one message explaining your situation and ask which current option fits.', // ⚠️ CONTENT: Reflects dossier target audiences without claiming course names
      ctaLabel: 'Help Me Choose a Lesson Type', // ⚠️ CONTENT: Chooser CTA label
      ctaMessage: 'Hello Freeway Driving School, I am not sure whether manual or automatic suits me best. Could someone help me understand the options currently available?', // ⚠️ CONTENT: Guidance enquiry message
    },
    collectStrip: {
      tag: '[COLLECT FROM OWNER]', // ⚠️ CONTENT: Explicit slot marker
      heading: 'Official package sheet — ready to drop in', // ⚠️ CONTENT: Intentional content slot heading
      body: 'Nothing below has been guessed. Once Freeway supplies its current sheet, replace this strip with the exact course names and terms.', // ⚠️ CONTENT: Explains why no prices or durations appear
      items: [ // ⚠️ CONTENT: Missing content items named in dossier
        'Official course names', // ⚠️ CONTENT: Missing item
        'Current prices & what each fee includes', // ⚠️ CONTENT: Missing item
        'Training duration & lesson length', // ⚠️ CONTENT: Missing item
        'Theory / practical curriculum details', // ⚠️ CONTENT: Missing item — management clarification needed
      ],
    },
  },

  why: {
    id: 'why-freeway', // ⚠️ CONTENT: Section anchor id
    kicker: 'Why Freeway', // ⚠️ CONTENT: Dossier architecture label
    heading: 'Patient when you’re learning. Organised when you’re planning.', // ⚠️ CONTENT: Headline grounded in review themes and brand DNA
    intro: 'What stands out in Freeway’s customer feedback is simple and human: patient instructors, a friendly front desk, help with scheduling and growing confidence.', // ⚠️ CONTENT: Grounded in the four genuine review themes
    themes: [ // ⚠️ CONTENT: Only the four dossier-verified review themes
      {
        icon: 'patience', // ⚠️ CONTENT: Icon key mapped in App
        title: 'Patient instructors', // ⚠️ CONTENT: Exact genuine review theme
        body: 'A genuine theme in customer feedback — and a reassuring signal for learners who worry about making mistakes.', // ⚠️ CONTENT: Paraphrase of theme, not attributed quotation
      },
      {
        icon: 'admin', // ⚠️ CONTENT: Icon key mapped in App
        title: 'Friendly administration', // ⚠️ CONTENT: Exact genuine review theme
        body: 'Approachable, friendly administration is another theme learners mention when describing their experience.', // ⚠️ CONTENT: Paraphrase of theme, not attributed quotation
      },
      {
        icon: 'schedule', // ⚠️ CONTENT: Icon key mapped in App
        title: 'Scheduling assistance', // ⚠️ CONTENT: Exact genuine review theme
        body: 'Customers mention help with scheduling — worth asking about when you need lessons to fit around work or family.', // ⚠️ CONTENT: Paraphrase of theme, not scheduling guarantee
      },
      {
        icon: 'confidence', // ⚠️ CONTENT: Icon key mapped in App
        title: 'Confidence-building', // ⚠️ CONTENT: Exact genuine review theme
        body: 'Building confidence is part of what learners value — feeling calmer and steadier as they learn.', // ⚠️ CONTENT: Paraphrase of theme, not guaranteed outcome
      },
    ],
    banner: {
      kicker: 'For nervous beginners & busy schedules', // ⚠️ CONTENT: Audience statement from dossier — not schedule promise
      heading: 'You don’t have to feel ready before you ask.', // ⚠️ CONTENT: Reassuring headline
      body: 'A WhatsApp enquiry is simply a conversation. Explain where you’re starting from, what worries you and when you hope to learn — then decide after Freeway’s team replies.', // ⚠️ CONTENT: Describes messaging only, no commitment claim beyond sending a message
      ctaLabel: 'Start a Low-Pressure Chat', // ⚠️ CONTENT: Banner CTA label
      ctaMessage: 'Hello Freeway Driving School, I am interested in learning, but I have a few questions first. Could someone patiently walk me through the options?', // ⚠️ CONTENT: Gentle WhatsApp message for nervous learners
      secondaryLabel: 'Read the review themes', // ⚠️ CONTENT: Plain anchor label to proof section
      secondaryHref: '#reviews', // ⚠️ CONTENT: Anchor to review proof section
    },
  },

  instructors: {
    id: 'instructors', // ⚠️ CONTENT: Section anchor id
    kicker: 'Meet the instructors', // ⚠️ CONTENT: Dossier architecture section eyebrow
    heading: 'The real team belongs here — faces, names and their own words.', // ⚠️ CONTENT: Honest placeholder heading
    intro: 'Put a face to the patience people mention in reviews. Approved portraits and short introductions from Freeway’s instructors will appear in these spaces as each profile is confirmed.', // ⚠️ CONTENT: Public-facing intro for intentional instructor slots
    collectTag: '[COLLECT FROM OWNER]', // ⚠️ CONTENT: Explicit slot marker
    swipeHint: 'Swipe across to view the instructor slots', // ⚠️ CONTENT: Mobile horizontal-scroll hint
    photoIdeal: '800 × 1000px', // ⚠️ CONTENT: Ideal portrait ratio and resolution
    photoSourceHint: 'Approved portrait sent directly by each Freeway instructor (confirm permission before publishing).', // ⚠️ CONTENT: Source hint on every portrait slot
    slots: [ // ⚠️ CONTENT: Generic slots only — no fabricated bios
      {
        index: '01', // ⚠️ CONTENT: Placeholder slot number, not an instructor rank
        namePrompt: 'Instructor name', // ⚠️ CONTENT: Slot label — replace with real instructor name
        rolePrompt: 'Role & manual/automatic teaching focus · confirm', // ⚠️ CONTENT: Prompt for verified teaching focus
        detailPrompt: 'One short bio in the instructor’s own words', // ⚠️ CONTENT: Prompt for approved biography
      },
      {
        index: '02', // ⚠️ CONTENT: Placeholder slot number, not an instructor rank
        namePrompt: 'Instructor name', // ⚠️ CONTENT: Slot label — replace with real instructor name
        rolePrompt: 'Role & manual/automatic teaching focus · confirm', // ⚠️ CONTENT: Prompt for verified teaching focus
        detailPrompt: 'One short bio in the instructor’s own words', // ⚠️ CONTENT: Prompt for approved biography
      },
      {
        index: '03', // ⚠️ CONTENT: Placeholder slot number, not an instructor rank
        namePrompt: 'Instructor name', // ⚠️ CONTENT: Slot label — replace with real instructor name
        rolePrompt: 'Role & manual/automatic teaching focus · confirm', // ⚠️ CONTENT: Prompt for verified teaching focus
        detailPrompt: 'One short bio in the instructor’s own words', // ⚠️ CONTENT: Prompt for approved biography
      },
    ],
    footerNote: 'Slot checklist: full name or preferred first name · role · approved bio · portrait consent · teaching vehicle type confirmed by management.', // ⚠️ CONTENT: Collection checklist for owner
    ctaLabel: 'Ask to Speak With the Team', // ⚠️ CONTENT: WhatsApp CTA label
    ctaMessage: 'Hello Freeway Driving School, I would like to ask about the instructors and how lessons are matched with learners.', // ⚠️ CONTENT: General team question via WhatsApp
  },

  proof: {
    id: 'reviews', // ⚠️ CONTENT: Section anchor id
    kicker: 'Student experiences', // ⚠️ CONTENT: Dossier architecture label
    heading: 'A 4.8 rating — and the feedback behind it.', // ⚠️ CONTENT: Uses supplied snapshot value — verify before launch
    body: 'Freeway’s supplied Google feedback highlights patient instructors, friendly administration, scheduling assistance and confidence-building. Individual reviews below are added only when copied word-for-word from the live listing.', // ⚠️ CONTENT: Honest public-facing provenance for theme summary and review slots
    ratingBig: '4.8', // ⚠️ CONTENT: Supplied rating out of five — verify before launch
    ratingOutOf: 'out of 5', // ⚠️ CONTENT: Rating scale label
    ratingPhrase: 'Rated by 241 Google reviewers', // ⚠️ CONTENT: Verifiable count phrasing
    snapshotLabel: 'Supplied snapshot · verify live on Google before publishing', // ⚠️ CONTENT: Verification note
    themeSummaryLabel: 'What reviewers highlight', // ⚠️ CONTENT: Label for summary chips (not quotes)
    themeSummary: [ // ⚠️ CONTENT: Dossier-supplied genuine themes only
      'Patient instructors', // ⚠️ CONTENT: Verified review theme
      'Friendly administration', // ⚠️ CONTENT: Verified review theme
      'Scheduling assistance', // ⚠️ CONTENT: Verified review theme
      'Confidence-building', // ⚠️ CONTENT: Verified review theme
    ],
    findOnGoogleLabel: 'Look up Freeway on Google', // ⚠️ CONTENT: Plain external lookup link label, not a claimed direct review URL
    slotsIntro: 'Two exact review slots are reserved below for verbatim quotes copied from Freeway’s live Google listing.', // ⚠️ CONTENT: Explanation of intentional testimonial placeholders
    slots: [ // ⚠️ CONTENT: Empty editorial review slots — never filled with invented quotes
      {
        label: 'Review excerpt slot 01', // ⚠️ CONTENT: Slot label
        prompt: 'Paste one real Google review about patient instruction here — word for word, unchanged.', // ⚠️ CONTENT: Collection instruction, not a testimonial
        attribution: 'Google reviewer name · [COLLECT FROM OWNER]', // ⚠️ CONTENT: Attribution slot
        sourceHint: 'Source: copy directly from Freeway’s live Google Business Profile reviews (also note review date).', // ⚠️ CONTENT: Source instruction for proof
      },
      {
        label: 'Review excerpt slot 02', // ⚠️ CONTENT: Slot label
        prompt: 'Paste one real Google review about confidence or friendly help here — word for word, unchanged.', // ⚠️ CONTENT: Collection instruction, not a testimonial
        attribution: 'Google reviewer name · [COLLECT FROM OWNER]', // ⚠️ CONTENT: Attribution slot
        sourceHint: 'Source: copy directly from Freeway’s live Google Business Profile reviews (also note review date).', // ⚠️ CONTENT: Source instruction for proof
      },
    ],
    collectTag: '[COLLECT FROM OWNER]', // ⚠️ CONTENT: Explicit marker on verbatim review slots
    curriculumNoteTitle: 'Clear curriculum details matter.', // ⚠️ CONTENT: Neutral trust heading reflecting need for management clarification
    curriculumNoteBody: 'Know what you are signing up for before you commit. Ask Freeway’s team to confirm the exact theory and practical topics included in your chosen course, alongside duration and fees.', // ⚠️ CONTENT: Consumer-facing curriculum clarity note — management verification in README
    curriculumCtaLabel: 'Ask Freeway What’s Covered', // ⚠️ CONTENT: CTA label for curriculum clarity
    curriculumCtaMessage: 'Hello Freeway Driving School, could you explain the current theory and practical curriculum included in your manual and automatic packages?', // ⚠️ CONTENT: Curriculum clarification enquiry
  },

  process: {
    id: 'process', // ⚠️ CONTENT: Section anchor id
    kicker: 'Enrolment enquiries', // ⚠️ CONTENT: Honest eyebrow — enquiry path is confirmed, internal policy is not
    heading: 'From first message to a plan you understand.', // ⚠️ CONTENT: Process heading without invented enrolment rules
    intro: 'Send one message, get the details for your chosen course and confirm what applies to you before you complete your registration.', // ⚠️ CONTENT: Public-facing enquiry flow — does not invent policy
    steps: [ // ⚠️ CONTENT: Customer communication flow — does not assert unverified internal policy
      {
        number: '01', // ⚠️ CONTENT: Sequence label
        title: 'Send a short message', // ⚠️ CONTENT: Step 1 action
        body: 'Tap any WhatsApp button or prepare a message with the form below. Mention manual or automatic interest and your experience level.', // ⚠️ CONTENT: Describes real site behaviour
      },
      {
        number: '02', // ⚠️ CONTENT: Sequence label
        title: 'Get the current details', // ⚠️ CONTENT: Step 2 action
        body: 'Ask Freeway’s team to confirm official course names, fees, duration, curriculum, requirements and payment options for you.', // ⚠️ CONTENT: What to ask — no invented answers
      },
      {
        number: '03', // ⚠️ CONTENT: Sequence label
        title: 'Agree the next step', // ⚠️ CONTENT: Step 3 action
        body: 'Once the details and schedule work for you, follow the registration instructions the team confirms for your chosen course.', // ⚠️ CONTENT: Defers to confirmed staff instructions
      },
    ],
    checklistKicker: 'For your first message', // ⚠️ CONTENT: Checklist card eyebrow
    checklistHeading: 'Four things worth mentioning', // ⚠️ CONTENT: Helpful prep card title
    checklistItems: [ // ⚠️ CONTENT: Helpful details for enquirer to volunteer, not official registration requirements
      'Manual, automatic or “please advise”', // ⚠️ CONTENT: Preference prompt
      'Complete beginner or some experience', // ⚠️ CONTENT: Experience prompt
      'Times you hope to learn (subject to confirmation)', // ⚠️ CONTENT: Scheduling preference prompt
      'Your budget or scheduling questions', // ⚠️ CONTENT: Question prompt — not fee quote
    ],
    collectStripLabel: 'To replace with official enrolment policy · [COLLECT FROM OWNER]', // ⚠️ CONTENT: Explicit owner collection slot
    collectItems: [ // ⚠️ CONTENT: Missing items specified in dossier
      'Registration requirements & documents', // ⚠️ CONTENT: Missing item
      'Accepted payment options & deposit policy', // ⚠️ CONTENT: Missing item
      'Scheduling, rescheduling & lesson duration rules', // ⚠️ CONTENT: Missing item
      'Verified accreditation documents (badges only with proof)', // ⚠️ CONTENT: Missing item — no unverified badges displayed
    ],
  },

  faq: {
    id: 'faq', // ⚠️ CONTENT: Section anchor id
    kicker: 'Questions, answered honestly', // ⚠️ CONTENT: FAQ eyebrow
    heading: 'Straight answers — or a direct question to the team.', // ⚠️ CONTENT: FAQ heading emphasising honesty
    intro: 'Here are the essentials we can confirm today — and a direct line to Freeway’s team for everything else.', // ⚠️ CONTENT: Public-facing FAQ introduction
    items: [
      {
        question: 'How much do driving lessons cost?', // ⚠️ CONTENT: FAQ topic requested in dossier (fees)
        answer: 'Current lesson prices are not listed on this page yet. Message Freeway on WhatsApp for today’s confirmed prices and ask exactly what each package includes before you pay.', // ⚠️ CONTENT: Honest price answer without invented figures
        ctaLabel: 'Ask for Current Fees', // ⚠️ CONTENT: WhatsApp CTA in answer
        ctaMessage: 'Hello Freeway Driving School, could you please confirm your current lesson fees and what is included in each package?', // ⚠️ CONTENT: Fee enquiry message
      },
      {
        question: 'How long does training take?', // ⚠️ CONTENT: FAQ topic requested in dossier (duration)
        answer: 'Course duration and individual lesson length are being confirmed for this page. Ask the team for the confirmed timing of the manual or automatic package you are considering, plus how sessions are scheduled.', // ⚠️ CONTENT: Honest duration answer
        ctaLabel: 'Ask About Duration', // ⚠️ CONTENT: WhatsApp CTA in answer
        ctaMessage: 'Hello Freeway Driving School, how long is training for your current manual and automatic packages, and how are lessons scheduled?', // ⚠️ CONTENT: Duration enquiry message
      },
      {
        question: 'Do you have manual and automatic vehicles?', // ⚠️ CONTENT: FAQ topic on training options
        answer: 'Yes — manual and automatic vehicles are advertised. Contact Freeway to confirm the specific packages currently running, the vehicles used and which option fits your goals.', // ⚠️ CONTENT: Fact from dossier plus confirmation prompt
        ctaLabel: 'Compare Both Options', // ⚠️ CONTENT: WhatsApp CTA in answer
        ctaMessage: 'Hello Freeway Driving School, please compare your current manual and automatic lesson options for me so I can decide which to book.', // ⚠️ CONTENT: Comparison enquiry message
      },
      {
        question: 'What do I need to register?', // ⚠️ CONTENT: FAQ topic requested in dossier (registration)
        answer: 'Official registration requirements and accepted payment options are best confirmed directly before you travel. Ask Freeway’s team for required documents, personal details and payment steps for your chosen course.', // ⚠️ CONTENT: Avoids inventing ID/document rules
        ctaLabel: 'Ask About Registration', // ⚠️ CONTENT: WhatsApp CTA in answer
        ctaMessage: 'Hello Freeway Driving School, please tell me the current registration requirements, required documents and payment options.', // ⚠️ CONTENT: Registration enquiry message
      },
      {
        question: 'I’m a nervous beginner. Is Freeway used to learners like me?', // ⚠️ CONTENT: FAQ for dossier’s nervous/first-time learner audience
        answer: 'Patient instructors and confidence-building are genuine themes in Freeway’s supplied Google review feedback. Tell the team in your first message that you are starting from zero or feeling anxious so they can explain how lessons work.', // ⚠️ CONTENT: Grounded in verified review themes; no guarantee promised
        ctaLabel: 'Tell the Team I’m Nervous', // ⚠️ CONTENT: Reassuring CTA label
        ctaMessage: 'Hello Freeway Driving School, I am a complete beginner and a bit nervous about driving. Could you explain how your lessons start and what I should expect?', // ⚠️ CONTENT: Beginner message
      },
      {
        question: 'What is covered in the curriculum?', // ⚠️ CONTENT: FAQ addressing curriculum clarity without repeating unverified claims
        answer: 'Ask Freeway’s team to confirm the exact theory and practical topics included in your specific course before you register. Official curriculum details are being confirmed for this page.', // ⚠️ CONTENT: Treats curriculum clarity as requiring management confirmation
        ctaLabel: 'Ask About the Curriculum', // ⚠️ CONTENT: WhatsApp CTA in answer
        ctaMessage: 'Hello Freeway Driving School, could you send or explain the official curriculum covered in my chosen driving course before I register?', // ⚠️ CONTENT: Curriculum enquiry message
      },
      {
        question: 'Where is Freeway Driving School located?', // ⚠️ CONTENT: Location FAQ
        answer: 'Freeway Driving School is at Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos. Check the map below or message the team on WhatsApp before visiting to confirm opening hours.', // ⚠️ CONTENT: Verified address and honest hours guidance
        ctaLabel: 'Get Directions by WhatsApp', // ⚠️ CONTENT: WhatsApp directions CTA
        ctaMessage: 'Hello Freeway Driving School, please confirm your location and directions from Skido Bus Stop / Addo Road, plus your opening hours.', // ⚠️ CONTENT: Directions enquiry
      },
    ],
  },

  location: {
    id: 'location', // ⚠️ CONTENT: Section anchor id
    kicker: 'Find Freeway in Ajah', // ⚠️ CONTENT: Location eyebrow
    heading: 'On Addo Road, easy to name and easy to ask about.', // ⚠️ CONTENT: Location heading without travel-time claims
    intro: 'Use the verified landmark address below. Google Maps can open turn-by-turn directions, and you can message the team before coming.', // ⚠️ CONTENT: Describes links only, no travel time claim
    addressLabel: 'Address', // ⚠️ CONTENT: Address card label
    address: 'Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos', // ⚠️ CONTENT: Verified address
    phoneLabel: 'Call directly', // ⚠️ CONTENT: Click-to-call phone card label (accurate tel: action)
    phoneDisplay: '+234 806 379 2941', // ⚠️ CONTENT: Verified phone
    instagramLabel: 'Instagram', // ⚠️ CONTENT: Social card label
    instagramHandle: '@freewaydriving', // ⚠️ CONTENT: Verified Instagram handle
    hoursNote: 'Opening hours · [COLLECT FROM OWNER] — confirm on WhatsApp before visiting.', // ⚠️ CONTENT: Intentional missing-info slot
    whatsappCtaLabel: 'Confirm Hours & Directions', // ⚠️ CONTENT: Primary location CTA (WhatsApp)
    whatsappCtaMessage: 'Hello Freeway Driving School, I would like to visit Praise Plaza at Skido Bus Stop, Addo Road. Please confirm your opening hours and directions.', // ⚠️ CONTENT: Location CTA WhatsApp message
    mapsLinkLabel: 'Open directions in Google Maps', // ⚠️ CONTENT: Plain utility link to external map (styled as link, not button CTA)
    mapCardLabel: 'Google Maps', // ⚠️ CONTENT: Label for live map card bar
    mapOpenLabel: 'Open Google Maps', // ⚠️ CONTENT: Short utility link label
    mapFallbackBadge: 'Area guide · not to scale', // ⚠️ CONTENT: Honest label on illustrated map fallback
    mapFallbackTitle: 'Praise Plaza · Skido Bus Stop', // ⚠️ CONTENT: Verified landmarks on map underlay
    mapFallbackSubline: 'Addo Road · Ajah, Lagos', // ⚠️ CONTENT: Verified road and locality on map underlay
    mapFallbackHint: 'Live map not loaded? Use Open Google Maps above or ask for directions on WhatsApp.', // ⚠️ CONTENT: Clear fallback note when embed is slow or offline
    mapTitle: 'Google Map showing Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos for Freeway Driving School', // ⚠️ CONTENT: Accessible iframe title
    mapNote: 'Map pin is generated from the supplied street address — confirm the exact pin on Google Maps before final launch.', // ⚠️ CONTENT: Map verification note
  },

  finalCta: {
    id: 'enquire', // ⚠️ CONTENT: Section anchor id
    kicker: 'Enquire or start registration', // ⚠️ CONTENT: Final CTA eyebrow
    heading: 'Your first step doesn’t have to be behind the wheel. Just a message.', // ⚠️ CONTENT: Final conversion headline
    body: 'Tell Freeway Driving School what you want to learn and what you want to know. Your message opens directly in WhatsApp to +234 806 379 2941.', // ⚠️ CONTENT: Describes real WhatsApp flow and verified number
    directCtaLabel: 'Chat Directly on WhatsApp', // ⚠️ CONTENT: Direct WhatsApp CTA label
    directCtaMessage: 'Hello Freeway Driving School, I am ready to enquire about registering for driving lessons. Please guide me on the next steps.', // ⚠️ CONTENT: High-intent WhatsApp message
    callLabel: 'Prefer to call? +234 806 379 2941', // ⚠️ CONTENT: Call utility link label
  },

  form: {
    heading: 'Prepare your WhatsApp message', // ⚠️ CONTENT: Enquiry form heading (H3)
    intro: 'Fill in what you know — or leave the optional fields blank. Nothing is sent until you press Send in WhatsApp.', // ⚠️ CONTENT: Explains form behaviour accurately
    nameLabel: 'Your name', // ⚠️ CONTENT: Form field label
    namePlaceholder: 'Type your name', // ⚠️ CONTENT: Form placeholder (instruction, not a fake person)
    nameRequiredError: 'Please enter your name so Freeway’s team knows who is messaging.', // ⚠️ CONTENT: Accessible validation message
    interestLegend: 'What are you interested in?', // ⚠️ CONTENT: Radio group label
    interestRequiredError: 'Please choose one option to continue.', // ⚠️ CONTENT: Accessible validation message
    interestOptions: [ // ⚠️ CONTENT: Enquirer preference choices — only manual and automatic are claimed as advertised
      'Manual lessons', // ⚠️ CONTENT: Preference option
      'Automatic lessons', // ⚠️ CONTENT: Preference option
      'Help me choose', // ⚠️ CONTENT: Preference option — guidance request
    ],
    experienceLabel: 'Your driving experience', // ⚠️ CONTENT: Select label
    experienceOptions: [ // ⚠️ CONTENT: Self-description options for enquirer
      'Complete beginner / first time', // ⚠️ CONTENT: Experience option
      'Some driving experience', // ⚠️ CONTENT: Experience option
      'Returning after a break', // ⚠️ CONTENT: Experience option (refresher audience from dossier)
    ],
    timingLabel: 'Preferred times (optional)', // ⚠️ CONTENT: Input label
    timingPlaceholder: 'e.g. after work on weekdays', // ⚠️ CONTENT: Example input format — not a claimed class time
    timingHint: 'A preference only — times are subject to Freeway’s confirmation.', // ⚠️ CONTENT: Availability disclaimer
    notesLabel: 'Anything else you want to ask? (optional)', // ⚠️ CONTENT: Textarea label
    notesPlaceholder: 'Questions about fees, duration, curriculum, documents…', // ⚠️ CONTENT: Helpful placeholder topics
    submitLabel: 'Continue in WhatsApp', // ⚠️ CONTENT: Form submit button label — opens wa.me
    privacyNote: 'No form details are stored or emailed by this website. Your answers only prepare a WhatsApp message on your device.', // ⚠️ CONTENT: Accurate privacy explanation (client-side state only)
    openedMessage: 'WhatsApp should now be open with your message ready. Review it and tap Send in WhatsApp.', // ⚠️ CONTENT: Post-submit status text (does not claim message was sent)
    fallbackLabel: 'Tap here if WhatsApp didn’t open', // ⚠️ CONTENT: Fallback WhatsApp anchor label after submission
    messageIntro: 'Hello Freeway Driving School, I am enquiring about lessons.', // ⚠️ CONTENT: Generated WhatsApp message opening
    messageLabels: { // ⚠️ CONTENT: Labels used inside the generated WhatsApp message
      name: 'Name', // ⚠️ CONTENT: Message field label
      interest: 'Interested in', // ⚠️ CONTENT: Message field label
      experience: 'Experience level', // ⚠️ CONTENT: Message field label
      timing: 'Preferred times (to confirm)', // ⚠️ CONTENT: Message field label
      notes: 'Questions', // ⚠️ CONTENT: Message field label
      close: 'Please confirm current availability and next steps. Thank you.', // ⚠️ CONTENT: Closing sentence in prefilled message
    },
  },

  footer: {
    blurb: 'Driving lessons in Ajah, Lagos. Manual and automatic vehicles advertised.', // ⚠️ CONTENT: Concise verified summary
    address: 'Praise Plaza, Skido Bus Stop, Addo Road, Ajah, Lagos', // ⚠️ CONTENT: Verified address
    phone: '+234 806 379 2941', // ⚠️ CONTENT: Verified phone number
    instagramLabel: 'Follow @freewaydriving on Instagram', // ⚠️ CONTENT: Verified social link label
    disclaimer: 'Concept preview — items marked [COLLECT FROM OWNER] are reserved for Freeway’s confirmed details before public launch.', // ⚠️ CONTENT: Discreet preview note explaining intentional slots
    bottomLine: 'Freeway Driving School · Ajah, Lagos', // ⚠️ CONTENT: Footer bottom identity line
  },

  floating: {
    whatsappAria: 'Message Freeway Driving School on WhatsApp', // ⚠️ CONTENT: Floating button accessible label
    whatsappText: 'Enquire on WhatsApp', // ⚠️ CONTENT: Floating pill text
    whatsappMessage: 'Hello Freeway Driving School, I would like to enquire about driving lessons.', // ⚠️ CONTENT: Floating button WhatsApp message
  },
} as const;

export const buildEnquiryMessage = (values: EnquiryFormValues): string => {
  const labels = business.form.messageLabels; // ⚠️ CONTENT: Uses message label configuration above
  const lines = [ // ⚠️ CONTENT: Multi-line WhatsApp body assembled from enquirer's own answers
    business.form.messageIntro,
    `${labels.name}: ${values.name.trim()}`, // ⚠️ CONTENT: User-supplied name line format
    `${labels.interest}: ${values.interest}`, // ⚠️ CONTENT: Selected interest line format
    `${labels.experience}: ${values.experience}`, // ⚠️ CONTENT: Selected experience line format
  ];

  if (values.timing.trim()) {
    lines.push(`${labels.timing}: ${values.timing.trim()}`); // ⚠️ CONTENT: Optional timing line format
  }

  if (values.notes.trim()) {
    lines.push(`${labels.notes}: ${values.notes.trim()}`); // ⚠️ CONTENT: Optional questions line format
  }

  lines.push(labels.close); // ⚠️ CONTENT: Closing sentence configured above
  return lines.join('\n'); // ⚠️ CONTENT: Newline separator for WhatsApp formatting
};
