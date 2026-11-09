import type { Metadata, Viewport } from 'next'
import { Lora, Source_Sans_3 } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getMenuPages, getSettings } from '@/sanity/fetch'
import { siteUrl } from '@/sanity/env'
import { urlFor } from '@/sanity/image'
import { t } from '@/lib/dict'
import './globals.css'

// Fonts are downloaded at build time and self-hosted – no requests to Google at runtime.
const lora = Lora({ subsets: ['latin', 'latin-ext'], variable: '--font-lora', display: 'swap' })
const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-source-sans',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  const og = s.seo?.ogImage?.asset
    ? urlFor(s.seo.ogImage).width(1200).height(630).fit('crop').url()
    : undefined
  return {
    metadataBase: new URL(siteUrl),
    title: { default: s.seo?.metaTitle || s.name, template: `%s | ${s.shortName ?? s.name}` },
    description: s.seo?.metaDescription,
    openGraph: {
      type: 'website',
      locale: 'pl_PL',
      siteName: s.name,
      images: og ? [og] : undefined,
    },
  }
}

export const viewport: Viewport = { themeColor: '#9a3b26' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, menuPages] = await Promise.all([getSettings(), getMenuPages()])
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.name,
    alternateName: settings.shortName,
    url: siteUrl,
    email: settings.email,
    telephone: settings.phone,
    address: settings.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: settings.address.split('\n')[0],
          addressLocality: 'Kraków',
          addressCountry: 'PL',
        }
      : undefined,
    sameAs: settings.social?.map((s) => s.url),
  }
  return (
    <html lang="pl" className={`${lora.variable} ${sourceSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          {t.skipToContent}
        </a>
        <Header settings={settings} menuPages={menuPages} />
        <main id="tresc" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer settings={settings} />
        {/* JSON-LD: structured data serialized by us (not editorial HTML); "<" escaped. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  )
}
