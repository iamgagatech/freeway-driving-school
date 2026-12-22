import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  CarFront,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  HeartHandshake,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MessagesSquare,
  Navigation,
  Phone,
  Plus,
  Quote,
  Star,
  Users,
  X,
} from 'lucide-react'
import { buildEnquiryMessage, business, phoneHref, whatsappUrl } from './data/business'
import type { EnquiryFormValues } from './data/business'

type CtaVariant = 'primary' | 'secondary' | 'dark' | 'outline' | 'light-outline'

const ctaClassNames: Record<CtaVariant, string> = {
  primary: 'cta-primary',
  secondary: 'cta-secondary',
  dark: 'cta-dark',
  outline: 'cta-outline',
  'light-outline': 'cta-light-outline',
}

type CtaSize = 'default' | 'compact' | 'header' | 'bar'

const ctaSizeClassNames: Record<CtaSize, string> = {
  default: 'min-h-[52px] gap-2.5 px-6 text-[15px]',
  compact: 'min-h-11 gap-2 px-3.5 text-xs min-[390px]:px-4 min-[390px]:text-sm',
  header:
    'min-h-11 gap-1.5 px-3 text-xs min-[360px]:gap-2 min-[360px]:px-3.5 min-[360px]:text-[13px] min-[400px]:gap-2.5 min-[400px]:px-4 min-[400px]:text-sm',
  bar: 'min-h-12 gap-2 px-3 text-[13px]',
}

interface WhatsAppButtonProps {
  label: string
  message: string
  variant?: CtaVariant
  className?: string
  size?: CtaSize
}

function WhatsAppButton({
  label,
  message,
  variant = 'primary',
  className = '',
  size = 'default',
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — ${business.labels.externalLinkNote}`}
      className={`btn-sweep group inline-flex shrink-0 items-center justify-center rounded-full font-sans font-semibold leading-tight ${ctaSizeClassNames[size]} ${ctaClassNames[variant]} ${className}`}
    >
      <WhatsAppIcon className={size === 'default' ? 'h-[18px] w-[18px]' : 'h-4 w-4'} />
      <span className="relative z-[1]">{label}</span>
    </a>
  )
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      className={`relative z-[1] shrink-0 ${className}`}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function RoadMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="46" height="46" rx="14" fill="currentColor" />
      <path d="M17 35V16.5C17 14.6 18.6 13 20.5 13H35" stroke="#E9A825" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M17.5 24H31" stroke="#F6F1E7" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M27 35l3.4-6.8" stroke="#F6F1E7" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

interface SectionKickerProps {
  children: ReactNode
  tone?: 'light' | 'dark'
}

function SectionKicker({ children, tone = 'light' }: SectionKickerProps) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-amber-brand" />
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.19em] sm:text-xs ${
          tone === 'dark' ? 'text-amber-bright' : 'text-amber-ink'
        }`}
      >
        {children}
      </p>
    </div>
  )
}

interface SectionHeaderProps {
  kicker: string
  heading: string
  intro?: string
  dark?: boolean
  headingId?: string
}

function SectionHeader({ kicker, heading, intro, dark = false, headingId }: SectionHeaderProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
      <div>
        <SectionKicker tone={dark ? 'dark' : 'light'}>{kicker}</SectionKicker>
        <h2
          id={headingId}
          className={`font-display text-[2.2rem] font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.35rem] ${
            dark ? 'text-ivory' : 'text-charcoal'
          }`}
        >
          {heading}
        </h2>
      </div>
      {intro ? (
        <p
          className={`max-w-xl text-base leading-7 sm:text-[17px] sm:leading-8 lg:justify-self-end ${
            dark ? 'text-ivory/75' : 'text-muted'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}

interface PlaceholderImgProps {
  src?: string
  srcSet?: string
  sizes?: string
  width: number
  height: number
  alt: string
  idealDimensions: string
  sourceHint: string
  captionTitle?: string
  variant?: 'photo' | 'portrait'
  priority?: boolean
  badge?: string
  indexLabel?: string
  className?: string
  rounded?: string
}

function PortraitArtwork() {
  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="portrait-studio" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FBF7EF" />
          <stop offset="58%" stopColor="#EFE4CF" />
          <stop offset="100%" stopColor="#D8C5A3" />
        </linearGradient>
        <radialGradient id="portrait-light" cx="50%" cy="34%" r="44%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id="portrait-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#181D1A" strokeOpacity="0.045" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="500" fill="url(#portrait-studio)" />
      <rect width="400" height="500" fill="url(#portrait-grid)" />
      <circle cx="200" cy="190" r="165" fill="url(#portrait-light)" />
      <path
        d="M66 478V222C66 118 334 118 334 222V478"
        fill="none"
        stroke="#181D1A"
        strokeOpacity="0.09"
        strokeWidth="1.5"
      />
      <path
        d="M176 264L176 328C130 340 108 376 102 470H298C292 376 270 340 224 328V264Z"
        fill="#E6D7BC"
        stroke="#2B332E"
        strokeOpacity="0.5"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <ellipse
        cx="200"
        cy="206"
        rx="58"
        ry="76"
        fill="#F5EDE1"
        stroke="#2B332E"
        strokeOpacity="0.56"
        strokeWidth="2.2"
      />
      <path d="M178 328Q200 345 222 328" fill="none" stroke="#E9A825" strokeWidth="2.5" strokeLinecap="round" />
      <g stroke="#181D1A" strokeOpacity="0.32" strokeWidth="1.5">
        <path d="M28 58V28H58" fill="none" />
        <path d="M342 28H372V58" fill="none" />
        <path d="M28 442V472H58" fill="none" />
        <path d="M342 472H372V442" fill="none" />
      </g>
      <g stroke="#E9A825" strokeWidth="4" strokeLinecap="round">
        <path d="M42 104v18" />
        <path d="M42 136v18" />
        <path d="M42 168v18" />
      </g>
    </svg>
  )
}

function PlaceholderImg({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  idealDimensions,
  sourceHint,
  captionTitle,
  variant = 'photo',
  priority = false,
  badge,
  indexLabel,
  className = '',
  rounded = 'rounded-[22px]',
}: PlaceholderImgProps) {
  const resolvedBadge =
    badge ?? (variant === 'portrait' ? business.labels.portraitPlaceholderTag : business.labels.photoPlaceholderTag)

  return (
    <figure className={`m-0 overflow-hidden bg-ivory-paper ${rounded} ${className}`}>
      <div
        className={`relative overflow-hidden bg-charcoal ${
          variant === 'portrait' ? 'aspect-[4/5] max-h-[350px] w-full md:max-h-none' : ''
        }`}
        {...(variant === 'portrait' && !src ? { role: 'img', 'aria-label': alt } : {})}
      >
        {src ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            width={width}
            height={height}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            {...(priority ? { fetchpriority: 'high' } : {})}
            decoding={priority ? 'sync' : 'async'}
            className={
              variant === 'portrait'
                ? 'h-full w-full object-cover object-top'
                : 'block aspect-[6/5] h-auto w-full object-cover sm:aspect-[16/10]'
            }
          />
        ) : (
          <PortraitArtwork />
        )}

        {variant !== 'portrait' ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-charcoal/45 to-transparent" />
        ) : null}

        <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full bg-charcoal/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-ivory shadow-sm backdrop-blur-sm sm:left-4 sm:top-4">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
          {resolvedBadge}
        </div>

        {indexLabel ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-3 font-display text-4xl font-semibold text-charcoal/20 sm:text-5xl"
          >
            {indexLabel}
          </span>
        ) : null}
      </div>

      <figcaption className="border-t border-charcoal/10 bg-ivory-paper px-4 py-3 text-charcoal">
        {captionTitle ? (
          <p className="mb-1 font-display text-[16px] font-semibold leading-snug text-charcoal sm:text-[17px]">
            {captionTitle}
          </p>
        ) : null}
        <p className="text-[11px] font-semibold leading-relaxed text-charcoal/85 sm:text-xs">
          <span className="font-bold uppercase tracking-wider text-amber-ink">{business.labels.idealLabel}: </span>
          {idealDimensions}
        </p>
        <p className="mt-0.5 text-[11px] leading-relaxed text-muted sm:text-xs">
          <span className="font-bold uppercase tracking-wider text-amber-ink">{business.labels.sourceLabel}: </span>
          {sourceHint}
        </p>
      </figcaption>
    </figure>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[74px] max-w-site items-center justify-between gap-2 px-2.5 min-[360px]:gap-3 min-[360px]:px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg pr-1 text-charcoal min-[360px]:gap-2.5"
        >
          <RoadMark className="h-9 w-9 text-charcoal min-[360px]:h-10 min-[360px]:w-10" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-semibold tracking-[-0.03em] min-[360px]:text-[21px]">{business.identity.shortName}</span>
            <span className="mt-1 hidden text-[10px] font-semibold tracking-[0.06em] text-muted min-[380px]:block">{business.identity.subline}</span>
          </span>
        </a>

        <nav aria-label={business.labels.headerNavLabel} className="hidden items-center gap-4 lg:flex xl:gap-7">
          {business.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-md px-1.5 text-[13px] font-semibold text-charcoal/80 transition-colors hover:text-charcoal hover:underline hover:decoration-amber-brand hover:decoration-2 hover:underline-offset-8 xl:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            label={business.labels.headerCtaLabel}
            message={business.labels.headerCtaMessage}
            variant="dark"
            size="header"
          />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 bg-ivory-paper text-charcoal lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? business.labels.menuClose : business.labels.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={business.labels.headerNavLabel}
          className="border-t border-charcoal/10 bg-ivory px-4 pb-5 pt-2 shadow-lg lg:hidden"
        >
          <ul className="mx-auto max-w-site divide-y divide-charcoal/10">
            {business.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-lg px-1 font-display text-xl font-medium text-charcoal"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 text-amber-ink" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

function HeroSection() {
  const hero = business.hero

  return (
    <section aria-label={business.identity.name} className="relative overflow-hidden bg-charcoal text-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-road-grain" />
      <svg
        aria-hidden="true"
        viewBox="0 0 700 700"
        className="pointer-events-none absolute -left-64 bottom-[-260px] h-[620px] w-[620px] text-ivory/[0.045] sm:-left-40"
        fill="none"
      >
        <path d="M80 720C90 440 210 210 620 40" stroke="currentColor" strokeWidth="120" />
        <path d="M80 720C90 440 210 210 620 40" stroke="#E9A825" strokeOpacity="0.8" strokeWidth="3" strokeDasharray="28 30" />
      </svg>

      <div className="relative mx-auto max-w-site px-4 pb-14 pt-9 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12 xl:gap-16">
          {/* Motion moment 1 of 3: gentle hero entrance */}
          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionKicker tone="dark">{hero.eyebrow}</SectionKicker>

            <h1 className="font-display text-[clamp(2.55rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ivory">
              <span className="block">{hero.titleTop}</span>
              <span className="block text-[0.78em] font-medium tracking-[-0.035em] text-ivory sm:text-[0.8em]">
                {hero.titleBottom}
              </span>
            </h1>

            <p className="mt-5 max-w-xl font-display text-[1.65rem] font-medium italic leading-[1.16] tracking-[-0.02em] text-amber-bright sm:mt-6 sm:text-[2.1rem]">
              {hero.tagline}
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-6 text-ivory/80 sm:mt-5 sm:text-[17px] sm:leading-7">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:flex-wrap sm:mt-7">
              <WhatsAppButton
                label={hero.primaryCtaLabel}
                message={hero.primaryCtaMessage}
                variant="primary"
                className="w-full min-[430px]:w-auto"
              />
              <WhatsAppButton
                label={hero.secondaryCtaLabel}
                message={hero.secondaryCtaMessage}
                variant="secondary"
                className="w-full min-[430px]:w-auto"
              />
            </div>

            <a
              href={hero.anchorLinkHref}
              className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ivory/75 underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-amber-bright"
            >
              {hero.anchorLinkLabel}
              <ArrowDown className="h-4 w-4 text-amber-brand" aria-hidden="true" />
            </a>

            <div className="mt-3 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 sm:mt-4">
              <div className="rounded-2xl border border-ivory/15 bg-ivory/[0.06] p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-amber-brand text-amber-brand" aria-hidden="true" />
                  <span className="font-display text-2xl font-semibold text-ivory">{hero.ratingValue}</span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-5 text-ivory/90">{hero.ratingCountPhrase}</p>
                <p className="mt-0.5 text-[10px] leading-4 text-ivory/55">{hero.ratingSnapshotNote}</p>
              </div>

              <div className="rounded-2xl border border-ivory/15 bg-ivory/[0.06] p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-amber-bright">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em]">{hero.locationKicker}</span>
                </div>
                <p className="mt-2 text-sm font-bold leading-5 text-ivory">{hero.locationValue}</p>
                <p className="mt-0.5 text-xs text-ivory/70">{hero.locationSubline}</p>
              </div>
            </div>
          </motion.div>

          <div className="relative lg:pt-2">
            <div className="edge-lit rounded-[30px] p-2 sm:p-2.5">
              <PlaceholderImg
                src={hero.image.src}
                srcSet={hero.image.srcSet}
                sizes={hero.image.sizes}
                width={hero.image.width}
                height={hero.image.height}
                alt={hero.image.alt}
                idealDimensions={hero.image.idealDimensions}
                sourceHint={hero.image.sourceHint}
                captionTitle={hero.image.slotTitle}
                priority
                rounded="rounded-[22px]"
                className="shadow-none"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ivory/10 bg-charcoal-soft px-4 py-3">
              <div className="flex items-center gap-2.5">
                <CarFront className="h-5 w-5 text-amber-bright" aria-hidden="true" />
                <span className="text-xs font-semibold text-ivory sm:text-sm">{hero.transmissionPill}</span>
              </div>
              <a
                href={business.contact.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-amber-bright underline decoration-amber-brand/50 underline-offset-4"
              >
                {hero.mapLinkLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustBar() {
  return (
    <section aria-label={business.trust.ariaLabel} className="border-b border-charcoal/10 bg-ivory-warm">
      <div className="mx-auto max-w-site px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        {/* Motion moment 2 of 3: trust strip reveal */}
        <motion.div
          initial={{ y: 10 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-0"
        >
          {business.trust.items.map((item, index) => (
            <div
              key={item.label}
              className={`${index > 0 ? 'lg:border-l lg:border-charcoal/12 lg:pl-7' : ''} ${
                index < business.trust.items.length - 1 ? 'lg:pr-7' : ''
              }`}
            >
              <p className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-charcoal sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-charcoal/90">{item.label}</p>
              <p className="mt-1 text-xs leading-5 text-muted">{item.detail}</p>
            </div>
          ))}
        </motion.div>
        <p className="mt-5 border-t border-charcoal/10 pt-3 text-[11px] leading-5 text-muted">{business.trust.note}</p>
      </div>
    </section>
  )
}

function TrainingSection() {
  const training = business.training

  return (
    <section id={training.id} aria-labelledby={`${training.id}-heading`} className="bg-ivory py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={training.kicker}
          heading={training.heading}
          intro={training.intro}
          headingId={`${training.id}-heading`}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {training.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[28px] border border-charcoal/10 bg-ivory-paper p-3 shadow-card sm:p-4"
            >
              <PlaceholderImg
                src={card.image.src}
                width={card.image.width}
                height={card.image.height}
                alt={card.image.alt}
                idealDimensions={card.image.idealDimensions}
                sourceHint={card.image.sourceHint}
                captionTitle={card.image.slotTitle}
                rounded="rounded-[20px]"
              />

              <div className="flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3 sm:pt-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-pale/70 px-3 py-1.5 text-xs font-bold text-amber-ink">
                    <CarFront className="h-3.5 w-3.5" aria-hidden="true" />
                    {card.badge}
                  </span>
                  <span className="font-display text-lg font-semibold text-muted">{card.number}</span>
                </div>

                <h3 className="mt-5 font-display text-4xl font-semibold tracking-[-0.035em] text-charcoal">{card.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted sm:text-base">{card.description}</p>

                <div className="mt-6 rounded-2xl bg-ivory px-4 py-4">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal/70">{training.confirmLabel}</p>
                  <ul className="mt-3 space-y-2.5">
                    {card.questions.map((question) => (
                      <li key={question} className="flex items-start gap-3 text-sm leading-6 text-charcoal">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-brand" />
                        <span>{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-charcoal/10 px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">{training.feePromptLabel}</span>
                  <span className="text-right text-sm font-bold text-charcoal">{training.feePromptValue}</span>
                </div>

                <div className="mt-auto pt-6">
                  <WhatsAppButton label={card.ctaLabel} message={card.ctaMessage} variant="dark" className="w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid items-center gap-6 rounded-[28px] border border-amber-ink/15 bg-sand p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-ink">{training.chooser.kicker}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] text-charcoal sm:text-3xl">
              {training.chooser.heading}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-charcoal/80 sm:text-base sm:leading-7">{training.chooser.body}</p>
          </div>
          <WhatsAppButton label={training.chooser.ctaLabel} message={training.chooser.ctaMessage} variant="dark" />
        </div>

        <div className="mt-6 rounded-[24px] border border-dashed border-charcoal/30 bg-ivory-warm/60 p-5 sm:p-7">
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-md bg-amber-pale px-2.5 py-1 text-[10px] font-extrabold tracking-[0.12em] text-amber-ink">
                {training.collectStrip.tag}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-charcoal">
                {training.collectStrip.heading}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{training.collectStrip.body}</p>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {training.collectStrip.items.map((item) => (
                <li key={item} className="flex min-h-12 items-center gap-2.5 rounded-xl border border-charcoal/10 bg-ivory-paper px-3.5 py-2.5 text-xs font-semibold leading-5 text-charcoal sm:text-sm">
                  <Plus className="h-4 w-4 shrink-0 text-amber-ink" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhySection() {
  const why = business.why
  const icons: Record<string, ReactNode> = {
    patience: <HeartHandshake className="h-6 w-6" aria-hidden="true" />,
    admin: <MessagesSquare className="h-6 w-6" aria-hidden="true" />,
    schedule: <CalendarClock className="h-6 w-6" aria-hidden="true" />,
    confidence: <Compass className="h-6 w-6" aria-hidden="true" />,
  }

  return (
    <section id={why.id} aria-labelledby={`${why.id}-heading`} className="bg-ivory-warm py-16 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={why.kicker} heading={why.heading} intro={why.intro} headingId={`${why.id}-heading`} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {why.themes.map((theme) => (
            <article key={theme.title} className="rounded-[24px] border border-charcoal/10 bg-ivory-paper p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-pale/80 text-amber-ink">
                  {icons[theme.icon]}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">{business.labels.reviewThemeTag}</span>
              </div>
              <h3 className="mt-6 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-charcoal">
                {theme.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{theme.body}</p>
            </article>
          ))}
        </div>

        <div className="edge-lit mt-10 overflow-hidden rounded-[32px] bg-charcoal text-ivory">
          <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.25fr_0.75fr] lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full border-[38px] border-amber-brand/[0.08]" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-bright">{why.banner.kicker}</p>
              <h3 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.85rem]">
                {why.banner.heading}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ivory/75">{why.banner.body}</p>
            </div>
            <div className="relative flex flex-col items-stretch lg:items-end">
              <WhatsAppButton label={why.banner.ctaLabel} message={why.banner.ctaMessage} variant="primary" />
              <a
                href={why.banner.secondaryHref}
                className="mt-3 inline-flex min-h-11 items-center gap-2 self-center text-sm font-semibold text-ivory/80 underline decoration-amber-brand/60 underline-offset-4 lg:self-end"
              >
                {why.banner.secondaryLabel}
                <ArrowDown className="h-4 w-4 text-amber-bright" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InstructorsSection() {
  const instructors = business.instructors

  return (
    <section id={instructors.id} aria-labelledby={`${instructors.id}-heading`} className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={instructors.kicker}
          heading={instructors.heading}
          intro={instructors.intro}
          headingId={`${instructors.id}-heading`}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-ivory-paper px-3.5 py-2 text-xs font-semibold text-charcoal">
            <Users className="h-3.5 w-3.5 text-amber-ink" aria-hidden="true" />
            {instructors.collectTag}
          </span>
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-muted md:hidden">
            {instructors.swipeHint}
            <ArrowRight className="h-3.5 w-3.5 text-amber-ink" aria-hidden="true" />
          </p>
        </div>

        <div
          role="region"
          aria-label={instructors.kicker}
          tabIndex={0}
          className="-mx-4 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0"
        >
          {instructors.slots.map((slot) => (
            <article
              key={slot.index}
              className="flex w-[80vw] max-w-[320px] shrink-0 snap-center flex-col overflow-hidden rounded-[26px] border border-charcoal/10 bg-ivory-paper shadow-card md:w-auto md:max-w-none"
            >
              <div className="p-3">
                <PlaceholderImg
                  width={800}
                  height={1000}
                  alt={`${business.labels.portraitPlaceholderTag}: ${slot.namePrompt} — ${slot.rolePrompt}`}
                  idealDimensions={instructors.photoIdeal}
                  sourceHint={instructors.photoSourceHint}
                  variant="portrait"
                  indexLabel={slot.index}
                  rounded="rounded-[18px]"
                />
              </div>
              <div className="px-5 pb-6 pt-3 sm:px-6">
                <h3 className="font-display text-2xl font-semibold italic tracking-[-0.02em] text-charcoal/80">{slot.namePrompt}</h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-ink">{slot.rolePrompt}</p>
                <p className="mt-3 border-t border-charcoal/10 pt-3 text-sm leading-6 text-muted">{slot.detailPrompt}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-charcoal/10 bg-ivory-warm px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-3xl text-xs leading-5 text-muted sm:text-sm">{instructors.footerNote}</p>
          <WhatsAppButton label={instructors.ctaLabel} message={instructors.ctaMessage} variant="outline" size="compact" />
        </div>
      </div>
    </section>
  )
}

function ReviewsSection() {
  const proof = business.proof

  return (
    <section id={proof.id} aria-labelledby={`${proof.id}-heading`} className="bg-charcoal py-16 text-ivory sm:py-24 lg:py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={proof.kicker} heading={proof.heading} intro={proof.body} dark headingId={`${proof.id}-heading`} />

        <div className="edge-lit mt-10 rounded-[30px] bg-charcoal-soft/80 p-6 sm:p-9 lg:mt-14">
          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div className="rounded-[24px] border border-ivory/10 bg-charcoal-deep/45 p-6 text-center sm:p-8 lg:text-left">
              <div className="flex items-end justify-center gap-3 lg:justify-start">
                <span className="font-display text-[5rem] font-semibold leading-[0.85] tracking-[-0.05em] text-amber-bright sm:text-[6.5rem]">
                  {proof.ratingBig}
                </span>
                <div className="pb-1 text-left">
                  <Star className="h-5 w-5 fill-amber-brand text-amber-brand" aria-hidden="true" />
                  <p className="mt-1 text-xs font-semibold text-ivory/75">{proof.ratingOutOf}</p>
                </div>
              </div>
              <p className="mt-6 font-display text-xl font-medium text-ivory">{proof.ratingPhrase}</p>
              <p className="mt-2 text-xs leading-5 text-ivory/60">{proof.snapshotLabel}</p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-bright">{proof.themeSummaryLabel}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {proof.themeSummary.map((theme, index) => (
                  <li key={theme} className="rounded-2xl border border-ivory/10 bg-ivory/[0.045] px-4 py-4">
                    <span className="text-[11px] font-bold tracking-[0.16em] text-amber-bright">0{index + 1}</span>
                    <p className="mt-1.5 font-display text-xl font-medium text-ivory">{theme}</p>
                  </li>
                ))}
              </ul>
              <a
                href={business.contact.googleReviewsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ivory/85 underline decoration-amber-brand/70 underline-offset-4 hover:text-amber-bright"
              >
                {proof.findOnGoogleLabel}
                <ArrowUpRight className="h-4 w-4 text-amber-bright" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-8 border-t border-ivory/10 pt-6 text-sm leading-6 text-ivory/70">{proof.slotsIntro}</p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {proof.slots.map((slot) => (
              <article key={slot.label} className="rounded-[22px] border border-dashed border-amber-brand/45 bg-ivory p-5 text-charcoal sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <Quote className="h-7 w-7 shrink-0 text-amber-ink" strokeWidth={1.6} aria-hidden="true" />
                  <span className="rounded-md bg-amber-pale px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-amber-ink">
                    {proof.collectTag}
                  </span>
                </div>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.15em] text-muted">{slot.label}</h3>
                <p className="mt-2 text-base font-medium leading-7 text-charcoal/80">{slot.prompt}</p>
                <p className="mt-4 border-t border-charcoal/10 pt-3 text-xs font-bold text-charcoal">{slot.attribution}</p>
                <p className="mt-1.5 text-[11px] leading-5 text-muted">{slot.sourceHint}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl bg-amber-pale/[0.09] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div className="max-w-2xl border-l-2 border-amber-brand pl-4">
              <h3 className="font-display text-xl font-semibold text-ivory">{proof.curriculumNoteTitle}</h3>
              <p className="mt-1.5 text-sm leading-6 text-ivory/75">{proof.curriculumNoteBody}</p>
            </div>
            <WhatsAppButton
              label={proof.curriculumCtaLabel}
              message={proof.curriculumCtaMessage}
              variant="primary"
              size="compact"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const process = business.process

  return (
    <section id={process.id} aria-labelledby={`${process.id}-heading`} className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={process.kicker} heading={process.heading} intro={process.intro} headingId={`${process.id}-heading`} />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <ol className="relative space-y-4">
            {process.steps.map((step) => (
              <li key={step.number} className="grid grid-cols-[52px_1fr] gap-4 rounded-[24px] border border-charcoal/10 bg-ivory-paper p-5 sm:grid-cols-[72px_1fr] sm:gap-6 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal font-display text-xl font-semibold text-amber-bright sm:h-16 sm:w-16 sm:text-2xl">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-charcoal">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px] sm:leading-7">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="self-start rounded-[28px] bg-sand p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-ink">{process.checklistKicker}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-charcoal sm:text-3xl">
              {process.checklistHeading}
            </h3>
            <ul className="mt-6 space-y-3">
              {process.checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-ivory-paper/80 px-3.5 py-3 text-sm font-semibold leading-6 text-charcoal">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-amber-ink" strokeWidth={2.6} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-8 rounded-[24px] border border-dashed border-charcoal/25 bg-ivory-warm/65 p-5 sm:p-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-amber-ink">{process.collectStripLabel}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {process.collectItems.map((item) => (
              <li key={item} className="rounded-xl border border-charcoal/10 bg-ivory-paper px-3.5 py-3 text-xs font-semibold leading-5 text-charcoal">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const faq = business.faq

  return (
    <section id={faq.id} aria-labelledby={`${faq.id}-heading`} className="bg-ivory-warm py-16 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={faq.kicker} heading={faq.heading} intro={faq.intro} headingId={`${faq.id}-heading`} />

        <div className="mx-auto mt-10 max-w-4xl space-y-3 lg:mt-14">
          {faq.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-[20px] border border-charcoal/10 bg-ivory-paper px-5 transition-colors open:border-amber-brand/60 sm:px-7"
            >
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-lg font-semibold leading-snug text-charcoal marker:hidden [&::-webkit-details-marker]:hidden sm:py-5 sm:text-[21px]">
                <span>{item.question}</span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-charcoal">
                  <ChevronDown className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-charcoal/10 pb-6 pt-4">
                <p className="text-[15px] leading-7 text-muted sm:text-base">{item.answer}</p>
                <div className="mt-4">
                  <WhatsAppButton label={item.ctaLabel} message={item.ctaMessage} variant="outline" size="compact" />
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function LocationSection() {
  const location = business.location

  return (
    <section id={location.id} aria-labelledby={`${location.id}-heading`} className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <SectionHeader kicker={location.kicker} heading={location.heading} intro={location.intro} headingId={`${location.id}-heading`} />

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <div className="edge-lit flex flex-col rounded-[28px] bg-charcoal p-6 text-ivory sm:p-8">
            <div className="space-y-5">
              <div className="rounded-2xl bg-ivory/[0.05] p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-bright">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {location.addressLabel}
                </p>
                <p className="mt-2 font-display text-xl font-medium leading-snug text-ivory">{location.address}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={phoneHref}
                  className="min-h-16 rounded-2xl border border-ivory/15 p-4 transition-colors hover:border-amber-brand/60"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-ivory/70">
                    <Phone className="h-3.5 w-3.5 text-amber-bright" aria-hidden="true" />
                    {location.phoneLabel}
                  </span>
                  <span className="mt-1.5 block text-sm font-bold text-ivory">{location.phoneDisplay}</span>
                </a>

                <a
                  href={business.identity.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-16 rounded-2xl border border-ivory/15 p-4 transition-colors hover:border-amber-brand/60"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-ivory/70">
                    <Instagram className="h-3.5 w-3.5 text-amber-bright" aria-hidden="true" />
                    {location.instagramLabel}
                  </span>
                  <span className="mt-1.5 block text-sm font-bold text-ivory">{location.instagramHandle}</span>
                </a>
              </div>

              <p className="flex items-start gap-2.5 text-sm leading-6 text-ivory/80">
                <Clock3 className="mt-1 h-4 w-4 shrink-0 text-amber-bright" aria-hidden="true" />
                <span>{location.hoursNote}</span>
              </p>
            </div>

            <div className="mt-auto pt-7">
              <WhatsAppButton label={location.whatsappCtaLabel} message={location.whatsappCtaMessage} variant="primary" className="w-full" />
              <a
                href={business.contact.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-ivory/85 underline decoration-amber-brand/60 underline-offset-4"
                aria-label={`${location.mapsLinkLabel} — ${business.labels.externalLinkNote}`}
              >
                <Navigation className="h-4 w-4 text-amber-bright" aria-hidden="true" />
                {location.mapsLinkLabel}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-charcoal/15 bg-ivory-paper p-2.5 shadow-card sm:p-3">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-ink">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {location.mapCardLabel}
              </p>
              <a
                href={business.contact.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold text-charcoal underline decoration-amber-brand decoration-2 underline-offset-4"
              >
                {location.mapOpenLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="relative overflow-hidden rounded-[20px] bg-ivory-warm">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden bg-ivory-warm p-5">
                <svg aria-hidden="true" viewBox="0 0 600 480" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-75">
                  <rect width="600" height="480" fill="#EFE7D8" />
                  <g stroke="#E3D7C0" strokeWidth="20" fill="none">
                    <path d="M-20 80L620 420" />
                    <path d="M40 500L520 -20" />
                    <path d="M-30 320L640 80" />
                    <path d="M160 -20L280 500" />
                  </g>
                  <g stroke="#FCF9F3" strokeWidth="30" fill="none" strokeLinecap="round">
                    <path d="M-40 390C130 350 260 250 640 90" />
                    <path d="M250 -20C270 140 310 280 420 500" />
                  </g>
                  <path d="M-40 390C130 350 260 250 640 90" stroke="#E9A825" strokeWidth="4" strokeDasharray="12 14" fill="none" />
                  <circle cx="292" cy="270" r="62" fill="#E9A825" fillOpacity="0.2" />
                  <circle cx="292" cy="270" r="34" fill="#E9A825" fillOpacity="0.28" />
                </svg>
                <div className="pointer-events-auto relative z-[1] max-w-[280px] rounded-2xl border border-charcoal/10 bg-ivory-paper/95 p-5 text-center shadow-card">
                  <span className="inline-flex rounded-full bg-amber-pale px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-ink">
                    {location.mapFallbackBadge}
                  </span>
                  <p className="mt-3 font-display text-xl font-semibold leading-snug text-charcoal">{location.mapFallbackTitle}</p>
                  <p className="mt-1 text-xs font-bold text-charcoal/70">{location.mapFallbackSubline}</p>
                  <p className="mt-3 text-xs leading-5 text-muted">{location.mapFallbackHint}</p>
                </div>
              </div>

              <iframe
                src={business.contact.mapsEmbedUrl}
                title={location.mapTitle}
                width="100%"
                height="460"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="relative z-[2] block min-h-[360px] w-full border-0 bg-transparent sm:min-h-[460px]"
              />
            </div>
            <p className="px-2 pb-1 pt-3 text-xs leading-5 text-muted">{location.mapNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function EnquiryFormCard() {
  const form = business.form
  const [values, setValues] = useState<EnquiryFormValues>({
    name: '',
    interest: form.interestOptions[2],
    experience: form.experienceOptions[0],
    timing: '',
    notes: '',
  })
  const [nameError, setNameError] = useState('')
  const [openedUrl, setOpenedUrl] = useState<string | null>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)

  const preparedHref = useMemo(() => whatsappUrl(buildEnquiryMessage(values)), [values])

  const validate = (): boolean => {
    if (!values.name.trim()) {
      setNameError(form.nameRequiredError)
      nameInputRef.current?.focus()
      return false
    }
    setNameError('')
    return true
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    setOpenedUrl(preparedHref)
    window.open(preparedHref, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="rounded-[28px] bg-ivory p-5 text-charcoal shadow-card sm:p-8">
      <form onSubmit={handleSubmit} noValidate>
        <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-charcoal sm:text-3xl">{form.heading}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{form.intro}</p>

        <div className="mt-6">
          <label htmlFor="enquiry-name" className="block text-sm font-bold text-charcoal">
            {form.nameLabel}
          </label>
          <input
            ref={nameInputRef}
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="given-name"
            required
            value={values.name}
            placeholder={form.namePlaceholder}
            aria-invalid={nameError ? 'true' : 'false'}
            aria-describedby={nameError ? 'enquiry-name-error' : undefined}
            onChange={(event) => {
              setValues((current) => ({ ...current, name: event.target.value }))
              if (nameError && event.target.value.trim()) setNameError('')
            }}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/20 bg-ivory-paper px-4 text-base text-charcoal placeholder:text-muted/70"
          />
          {nameError ? (
            <p id="enquiry-name-error" role="alert" className="mt-2 text-xs font-semibold text-[#8C2B16]">
              {nameError}
            </p>
          ) : null}
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-bold text-charcoal">{form.interestLegend}</legend>
          <div className="mt-2.5 grid grid-cols-1 gap-2 min-[350px]:grid-cols-3">
            {form.interestOptions.map((option) => {
              const selected = values.interest === option
              return (
                <label
                  key={option}
                  className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-1.5 py-2 text-center text-[11px] font-bold transition-colors min-[390px]:px-2.5 min-[390px]:text-xs ${
                    selected
                      ? 'border-charcoal bg-charcoal text-ivory'
                      : 'border-charcoal/20 bg-ivory-paper text-charcoal hover:border-amber-brand'
                  }`}
                >
                  <input
                    type="radio"
                    name="interest"
                    value={option}
                    checked={selected}
                    onChange={() => setValues((current) => ({ ...current, interest: option }))}
                    className="sr-only"
                  />
                  {option}
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-5">
          <label htmlFor="enquiry-experience" className="block text-sm font-bold text-charcoal">
            {form.experienceLabel}
          </label>
          <select
            id="enquiry-experience"
            name="experience"
            value={values.experience}
            onChange={(event) => setValues((current) => ({ ...current, experience: event.target.value }))}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/20 bg-ivory-paper px-4 text-sm font-medium text-charcoal"
          >
            {form.experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5">
          <label htmlFor="enquiry-timing" className="block text-sm font-bold text-charcoal">
            {form.timingLabel}
          </label>
          <input
            id="enquiry-timing"
            name="timing"
            type="text"
            value={values.timing}
            placeholder={form.timingPlaceholder}
            aria-describedby="enquiry-timing-hint"
            onChange={(event) => setValues((current) => ({ ...current, timing: event.target.value }))}
            className="mt-2 min-h-12 w-full rounded-xl border border-charcoal/20 bg-ivory-paper px-4 text-base text-charcoal placeholder:text-muted/70"
          />
          <p id="enquiry-timing-hint" className="mt-1.5 text-xs text-muted">
            {form.timingHint}
          </p>
        </div>

        <div className="mt-5">
          <label htmlFor="enquiry-notes" className="block text-sm font-bold text-charcoal">
            {form.notesLabel}
          </label>
          <textarea
            id="enquiry-notes"
            name="notes"
            rows={3}
            value={values.notes}
            placeholder={form.notesPlaceholder}
            onChange={(event) => setValues((current) => ({ ...current, notes: event.target.value }))}
            className="mt-2 w-full rounded-xl border border-charcoal/20 bg-ivory-paper px-4 py-3 text-base text-charcoal placeholder:text-muted/70"
          />
        </div>

        <div className="mt-6">
          <button
            type="submit"
            className={`btn-sweep inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full px-5 text-center text-[15px] font-bold leading-tight ${ctaClassNames.dark}`}
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span className="relative z-[1]">{form.submitLabel}</span>
          </button>
          <p className="mt-3 text-xs leading-5 text-muted">{form.privacyNote}</p>

          {openedUrl ? (
            <div role="status" className="mt-4 rounded-xl border border-amber-brand/50 bg-amber-pale/50 p-3.5 text-xs leading-5 text-charcoal">
              <p>{form.openedMessage}</p>
              <a
                href={openedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center font-bold text-amber-ink underline underline-offset-4"
              >
                {form.fallbackLabel}
              </a>
            </div>
          ) : null}
        </div>
      </form>
    </div>
  )
}

function FinalCtaSection() {
  const cta = business.finalCta

  return (
    <section id={cta.id} aria-labelledby={`${cta.id}-heading`} className="bg-charcoal pb-20 pt-16 text-ivory sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div className="edge-lit relative overflow-hidden rounded-[32px] bg-charcoal p-6 sm:p-9 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full bg-amber-brand/10 blur-3xl" />

          <div className="relative grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            {/* Motion moment 3 of 3: final invitation reveal */}
            <motion.div
              initial={{ y: 10 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="lg:sticky lg:top-28"
            >
              <SectionKicker tone="dark">{cta.kicker}</SectionKicker>
              <h2
                id={`${cta.id}-heading`}
                className="font-display text-[2.35rem] font-medium leading-[1.04] tracking-[-0.04em] text-ivory sm:text-5xl"
              >
                {cta.heading}
              </h2>
              <p className="mt-5 text-base leading-7 text-ivory/75">{cta.body}</p>

              <div className="mt-7">
                <WhatsAppButton label={cta.directCtaLabel} message={cta.directCtaMessage} variant="primary" className="w-full sm:w-auto" />
              </div>

              <div className="mt-7 space-y-3 border-t border-ivory/15 pt-6">
                <a
                  href={phoneHref}
                  className="flex min-h-12 items-center gap-3 rounded-xl text-base font-bold text-ivory hover:text-amber-bright"
                >
                  <Phone className="h-5 w-5 text-amber-bright" aria-hidden="true" />
                  {cta.callLabel}
                </a>
                <p className="flex items-start gap-3 text-sm leading-6 text-ivory/75">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-amber-bright" aria-hidden="true" />
                  <span>{business.contact.addressFull}</span>
                </p>
                <p className="flex items-center gap-3 text-sm text-ivory/75">
                  <MessageCircle className="h-4 w-4 text-amber-bright" aria-hidden="true" />
                  {business.contact.whatsappDisplay}
                </p>
              </div>
            </motion.div>

            <EnquiryFormCard />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const footer = business.footer

  return (
    <footer className="border-t border-ivory/10 bg-charcoal-deep pb-28 pt-10 text-ivory md:pb-10">
      <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr_1fr]">
          <div>
            <a href="#top" className="inline-flex min-h-11 items-center gap-3 text-ivory">
              <RoadMark className="h-10 w-10 text-charcoal" />
              <span className="font-display text-2xl font-semibold">{business.identity.name}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-6 text-ivory/65">{footer.blurb}</p>
            <p className="mt-3 max-w-lg text-xs leading-5 text-ivory/65">{footer.disclaimer}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-bright">{business.location.addressLabel}</p>
            <p className="mt-3 text-sm leading-6 text-ivory/80">{footer.address}</p>
            <a href={phoneHref} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-ivory hover:text-amber-bright">
              {footer.phone}
            </a>
          </div>

          <div className="flex flex-col items-start">
            <a
              href={business.identity.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold text-ivory hover:text-amber-bright"
              aria-label={`${footer.instagramLabel} — ${business.labels.externalLinkNote}`}
            >
              <Instagram className="h-4 w-4 text-amber-bright" aria-hidden="true" />
              {footer.instagramLabel}
            </a>
            <nav aria-label={business.labels.headerNavLabel} className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {business.nav.links.slice(0, 4).map((link) => (
                <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center text-xs font-medium text-ivory/65 hover:text-ivory">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center">
          <p>{footer.bottomLine}</p>
          <a href="#top" className="inline-flex min-h-11 items-center self-start font-semibold text-ivory/75 sm:self-auto">
            {business.labels.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

function FloatingContact() {
  return (
    <>
      <a
        href={whatsappUrl(business.floating.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${business.floating.whatsappAria} — ${business.labels.externalLinkNote}`}
        className={`btn-sweep fixed bottom-6 right-6 z-30 hidden min-h-[54px] items-center gap-2.5 rounded-full border px-5 text-sm font-bold md:inline-flex ${ctaClassNames.primary}`}
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="relative z-[1]">{business.floating.whatsappText}</span>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/15 bg-ivory/95 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden">
        <div role="region" aria-label={business.labels.mobileBarLabel} className="mx-auto max-w-md">
          <WhatsAppButton
            label={business.labels.floatingWhatsAppLabel}
            message={business.floating.whatsappMessage}
            variant="primary"
            size="bar"
            className="w-full"
          />
        </div>
      </div>
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-ivory font-sans text-charcoal antialiased">
        <a
          href="#main-content"
          className="skip-link fixed left-4 top-3 z-50 -translate-y-24 rounded-lg bg-amber-brand px-4 py-3 text-sm font-bold text-charcoal shadow-lg focus:translate-y-0"
        >
          {business.labels.skipLink}
        </a>

        <Header />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <TrustBar />
          <TrainingSection />
          <WhySection />
          {/* Proof sequence honours dossier archetypes: approved instructor profiles first, then student experiences */}
          <InstructorsSection />
          <ReviewsSection />
          <ProcessSection />
          <FaqSection />
          <LocationSection />
          <FinalCtaSection />
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </MotionConfig>
  )
}
