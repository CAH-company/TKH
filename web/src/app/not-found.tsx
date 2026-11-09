import Link from 'next/link'
import { t } from '@/lib/dict'

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{t.notFoundTitle}</h1>
      <p className="mt-5 max-w-xl text-xl text-stone">{t.notFoundText}</p>
      <p className="mt-9">
        <Link href="/" className="btn">
          {t.goHome}
        </Link>
      </p>
    </div>
  )
}
