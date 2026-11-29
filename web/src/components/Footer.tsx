import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'
import { SocialIcon } from './SocialIcon'

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-4 text-white no-underline">
            <span aria-hidden className="monogram h-16 w-16 shrink-0 text-white" />
            <span className="font-serif text-xl font-bold leading-snug">{settings.name}</span>
          </Link>
          {settings.footerText && <p className="mt-4 text-white/75">{settings.footerText}</p>}
        </div>
        <address className="not-italic [&_a]:text-white [&_a]:underline [&_a:hover]:text-brass">
          <p className="font-bold text-brass">{t.contact}</p>
          {settings.address && <p className="mt-3 whitespace-pre-line">{settings.address}</p>}
          {settings.email && (
            <p className="mt-2">
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          )}
          {settings.phone && (
            <p className="mt-1">
              <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a>
            </p>
          )}
          {settings.nip && <p className="mt-3 text-sm text-white/75">NIP {settings.nip}</p>}
        </address>
        <div>
          <p className="font-bold text-brass">{t.quickLinks}</p>
          <ul className="mt-3 space-y-2 [&_a]:text-white [&_a]:underline [&_a:hover]:text-brass">
            <li>
              <Link href="/aktualnosci/">{t.news}</Link>
            </li>
            <li>
              <Link href="/odczyty/">{t.tuesdayReadings}</Link>
            </li>
            <li>
              <Link href="/wydawnictwo/">{t.publications}</Link>
            </li>
            <li>
              <Link href="/partnerzy/">{t.sponsors}</Link>
            </li>
            <li>
              <Link href="/czlonkostwo/">{t.becomeMember}</Link>
            </li>
            {settings.social?.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <SocialIcon label={s.label} className="h-4 w-4" />
                  {s.label}
                  <span className="sr-only"> {t.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-sm text-white/75">
        © {new Date().getFullYear()} {settings.shortName ?? settings.name}
      </div>
    </footer>
  )
}
