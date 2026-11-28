import Image from 'next/image'
import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'
import { NAV } from '@/lib/nav'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'

export function Header({ settings }: { settings: SiteSettings }) {
  return (
    <header className="relative border-b border-line bg-paper">
      <div className="container-page flex items-center justify-between gap-6 py-4">
        <Link href="/" className="group flex items-center gap-4 text-ink no-underline">
          <Image
            src="/brand/logo-t.png"
            alt=""
            width={56}
            height={55}
            priority
            className="h-14 w-auto shrink-0"
          />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold sm:text-xl">
              {settings.shortName ?? settings.name}
            </span>
            <span className="hidden max-w-sm text-sm text-stone sm:block">{settings.name}</span>
          </span>
        </Link>
        <Link href="/czlonkostwo/" className="btn hidden lg:inline-flex">
          {t.becomeMember}
        </Link>
        <MobileNav entries={NAV} />
      </div>
      <div className="hidden border-t border-line lg:block">
        <div className="container-page py-3">
          <DesktopNav entries={NAV} />
        </div>
      </div>
    </header>
  )
}
