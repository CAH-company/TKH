import Link from 'next/link'
import { LuArrowLeft } from 'react-icons/lu'

/** "Back to the list" link; the arrow nudges left on hover (see .link-back in globals.css). */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="link-back">
      <LuArrowLeft aria-hidden className="h-5 w-5" />
      {children}
    </Link>
  )
}
