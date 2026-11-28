'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'
import { isGroup, type NavEntry, type NavGroup } from '@/lib/nav'
import { t } from '@/lib/dict'

const linkCls = 'font-semibold text-ink no-underline hover:text-brick hover:underline'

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
        className={`${linkCls} inline-flex items-center gap-1.5 ${active ? 'text-brick' : ''}`}
      >
        {group.label}
        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="mt-0.5">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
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
              className="block px-5 py-2.5 font-semibold text-ink no-underline hover:bg-paper-2 hover:text-brick"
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
                aria-current={pathname === e.href ? 'page' : undefined}
                className={`${linkCls} ${pathname.startsWith(e.href) ? 'text-brick' : ''}`}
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
