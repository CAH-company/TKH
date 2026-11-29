'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import { isGroup, type NavEntry, type NavGroup } from '@/lib/nav'
import { t } from '@/lib/dict'

const linkCls = 'nav-link font-bold text-ink no-underline hover:text-accent'

function Group({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)
  const id = useId()
  const active = group.items.some((i) => pathname.startsWith(i.href))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        aria-current={active ? 'true' : undefined}
        className={`${linkCls} inline-flex items-center gap-1.5 ${active ? 'text-accent' : ''}`}
      >
        {group.label}
        <LuChevronDown aria-hidden className={`mt-0.5 h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        id={id}
        hidden={!open}
        className="absolute left-0 top-full z-30 min-w-64 border border-line bg-paper py-2 shadow-lg"
      >
        {group.items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              aria-current={pathname === i.href ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className="block px-5 py-2.5 font-bold text-ink no-underline hover:bg-paper-2 hover:text-accent"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  )
}

export function DesktopNav({ entries }: { entries: NavEntry[] }) {
  const pathname = usePathname() ?? ''
  return (
    <nav aria-label={t.mainNav} className="hidden lg:block">
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
        {entries.map((e) =>
          isGroup(e) ? (
            <Group key={e.label} group={e} pathname={pathname} />
          ) : (
            <li key={e.href}>
              <Link
                href={e.href}
                aria-current={pathname === e.href ? 'page' : pathname.startsWith(e.href) ? 'true' : undefined}
                className={`${linkCls} ${pathname.startsWith(e.href) ? 'text-accent' : ''}`}
              >
                {e.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  )
}
