import type { Sponsor } from '@/lib/types'
import { SanityImg } from './SanityImg'
import { t } from '@/lib/dict'

export function SponsorLogo({ sponsor, size = 'md' }: { sponsor: Sponsor; size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-28 w-56' : 'h-20 w-40'
  const maxH = size === 'lg' ? 'max-h-20' : 'max-h-12'
  const inner = sponsor.logo?.asset ? (
    <SanityImg
      image={{ ...sponsor.logo, alt: sponsor.logo.alt || sponsor.name }}
      width={size === 'lg' ? 448 : 320}
      className={`${maxH} h-auto w-auto max-w-full object-contain`}
    />
  ) : (
    <span className="text-center font-serif font-bold text-stone">{sponsor.name}</span>
  )
  const cls = `grid ${box} place-items-center rounded-sm bg-white p-4 no-underline shadow-[0_0_0_1px_var(--color-line)]`
  return sponsor.url ? (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} hover:shadow-[0_0_0_2px_var(--color-accent)]`}
    >
      {inner}
      <span className="sr-only"> {t.opensInNewTab}</span>
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  )
}
