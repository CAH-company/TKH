import Image from 'next/image'
import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'
import { t } from '@/lib/dict'
import { getNavConfig } from '@/sanity/fetch'
import { resolveNav } from '@/lib/nav'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'

export async function Header({ settings }: { settings: SiteSettings }) {
  const entries = resolveNav(await getNavConfig())
  return (
    <header className="relative border-b border-line bg-paper">
      <div className="container-page flex items-center justify-between gap-3 py-3 sm:gap-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3 text-ink no-underline sm:gap-4">
          <Image
            src="/brand/logo-t.png"
            alt=""
            width={56}
            height={55}
            priority
            className="h-11 w-auto shrink-0 sm:h-14"
          />
          <span className="min-w-0 font-serif text-[0.95rem] font-bold leading-tight sm:max-w-md sm:text-lg lg:text-xl">
            {settings.name}
          </span>
        </Link>
        <Link href="/czlonkostwo/" className="btn hidden lg:inline-flex">
          {t.becomeMember}
        </Link>
        <MobileNav entries={entries} />
      </div>
      <div className="hidden border-t border-line lg:block">
        <div className="container-page py-3">
          <DesktopNav entries={entries} />
        </div>
      </div>
    </header>
  )
}
