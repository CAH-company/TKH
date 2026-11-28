import Image from 'next/image'
import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'
import { SocialIcon } from './SocialIcon'

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="mt-24 border-t border-line bg-paper-2">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-4 text-ink no-underline">
            <Image
              src="/brand/logo-t.png"
              alt=""
              width={64}
              height={63}
              className="h-16 w-auto shrink-0"
            />
            <span className="font-serif text-xl font-semibold leading-snug">{settings.name}</span>
          </Link>
          {settings.footerText && <p className="mt-4 text-stone">{settings.footerText}</p>}
        </div>
        <address className="not-italic">
          <p className="eyebrow">{t.contact}</p>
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
          {settings.nip && <p className="mt-3 text-sm text-stone">NIP {settings.nip}</p>}
        </address>
        <div>
          <p className="eyebrow">{t.quickLinks}</p>
          <ul className="mt-3 space-y-2">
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
      <div className="border-t border-line py-5 text-center text-sm text-stone">
        © {new Date().getFullYear()} {settings.shortName ?? settings.name}
      </div>
    </footer>
  )
}
