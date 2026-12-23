import type { ReactNode } from 'react'
import { ArrowRight, Phone, Star } from 'lucide-react'
import { business, callHref, whatsappHref } from '../data/business'

const looks = {
  orange: 'btn-orange',
  navy: 'btn-navy',
  outline: 'btn-outline',
  'outline-light': 'btn-outline-light',
}

type Look = keyof typeof looks

interface ButtonProps {
  children: ReactNode
  look?: Look
  className?: string
}

/** Added to links that leave the site, for people using a screen reader. */
export const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

export function WhatsAppButton({
  message,
  children,
  look = 'orange',
  className = '',
}: ButtonProps & { message: string }) {
  const channel = String(children).includes('WhatsApp') ? '' : ' on WhatsApp'

  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${looks[look]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span>
        {children}
        <span className="sr-only">{channel} (opens in a new tab)</span>
      </span>
    </a>
  )
}

export function CallButton({ children, look = 'outline', className = '' }: ButtonProps) {
  return (
    <a href={callHref} className={`btn ${looks[look]} ${className}`}>
      <Phone className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </a>
  )
}

export function LinkButton({
  href,
  children,
  look = 'outline',
  className = '',
}: ButtonProps & { href: string }) {
  return (
    <a href={href} className={`btn ${looks[look]} ${className}`}>
      {children}
    </a>
  )
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="link">
      {children}
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  )
}

export function GoogleRating({ className = '' }: { className?: string }) {
  const { score, reviews, checked } = business.googleRating
  return (
    <div className={className}>
      <p className="flex items-center gap-3">
        <span className="font-display text-6xl font-medium leading-none tracking-[-0.04em]">{score}</span>
        <span className="font-semibold leading-snug">
          out of 5
          <br />
          on Google
        </span>
      </p>
      <Stars score={score} className="mt-4" />
      <p className="mt-3 text-[0.95rem]">
        {reviews} reviews, as of {checked}
      </p>
    </div>
  )
}

/** Five stars filled to the exact score, so 4.8 never looks like a full 5. */
function Stars({ score, className = '' }: { score: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`flex gap-1 ${className}`}>
      {[0, 1, 2, 3, 4].map((star) => {
        const empty = 100 * (1 - Math.min(Math.max(score - star, 0), 1))
        return (
          <span key={star} className="relative">
            <Star className="h-5 w-5 fill-navy/20" strokeWidth={0} />
            <Star
              className="absolute inset-0 h-5 w-5 fill-orange"
              strokeWidth={0}
              style={{ clipPath: `inset(0 ${empty.toFixed(0)}% 0 0)` }}
            />
          </span>
        )
      })}
    </span>
  )
}

export function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" className={`shrink-0 ${className}`}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/** The Freeway "F" with a lane marking cut into it. */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="currentColor" />
      <path d="M17 35V16.5C17 14.6 18.6 13 20.5 13H35" stroke="#F09D34" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M17.5 24H31" stroke="#F6F1E7" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M27 35l3.4-6.8" stroke="#F6F1E7" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
