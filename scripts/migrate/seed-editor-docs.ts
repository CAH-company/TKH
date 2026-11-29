/**
 * Creates the two editable singletons with today's content, so editors start from what the
 * site already shows instead of an empty form:
 *   - navigation (main menu, built from web/src/lib/nav.ts; links to CMS pages become references)
 *   - homePage   (texts of the home page)
 * Uses createIfNotExists, so re-running never overwrites editor changes.
 *   tsx seed-editor-docs.ts [--dry-run]
 */
import { config } from 'dotenv'
import { createClient } from '@sanity/client'
import { NAV, isGroup, type NavLink } from '../../web/src/lib/nav'

config({ path: ['../../.env.local', '.env.local'] })
const dryRun = process.argv.includes('--dry-run')
const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const token = process.env.SANITY_WRITE_TOKEN
if (!projectId || (!dryRun && !token)) {
  console.error('Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN in .env.local')
  process.exit(1)
}
const client = createClient({
  projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

const SECTIONS = new Set([
  '/aktualnosci/',
  '/wydawnictwo/',
  '/konkursy/',
  '/galeria/',
  '/mapa/',
  '/partnerzy/',
  '/kontakt/',
])

async function main() {
  const pages = await client.fetch<{ _id: string; slug: string }[]>(
    `*[_type == "page" && !(_id in path("drafts.**")) && defined(slug.current)]{ _id, "slug": slug.current }`,
  )
  const idBySlug = new Map(pages.map((p) => [p.slug, p._id]))
  const key = (s: string) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40)

  const target = (l: NavLink) => {
    const slug = l.href.replace(/^\/|\/$/g, '')
    const id = idBySlug.get(slug)
    if (SECTIONS.has(l.href)) return { section: l.href }
    if (id) return { page: { _type: 'reference', _ref: id } }
    console.warn(`  no page "${slug}" in Sanity, stored as a plain path: ${l.href}`)
    return { url: l.href }
  }

  const entries = NAV.map((e) =>
    isGroup(e)
      ? {
          _type: 'navEntry',
          _key: key(e.label),
          label: e.label,
          children: e.items.map((i) => ({
            _type: 'navLink',
            _key: key(i.label),
            label: i.label,
            ...target(i),
          })),
        }
      : { _type: 'navEntry', _key: key(e.label), label: e.label, ...target(e) },
  )

  const settings = await client.fetch<{ seo?: { metaDescription?: string } } | null>(
    `*[_id == "siteSettings"][0]{ seo{ metaDescription } }`,
  )

  const docs = [
    { _id: 'navigation', _type: 'navigation', entries },
    {
      _id: 'homePage',
      _type: 'homePage',
      heroLead: settings?.seo?.metaDescription ?? '',
      readingsTitle: 'Odczyty wtorkowe',
      readingsText:
        'Odczyty naukowe odbywają się cyklicznie we wtorki i należą do najważniejszych regularnych wydarzeń Towarzystwa. Sprawdź harmonogram na bieżący miesiąc.',
      readingsButton: 'Zobacz harmonogram',
      visitUsLead: 'Nagrania z odczytów i bieżące wydarzenia znajdziesz w naszych mediach.',
    },
  ]

  if (dryRun) {
    console.log(JSON.stringify(docs, null, 2))
    return
  }
  const tx = client.transaction()
  for (const d of docs) tx.createIfNotExists(d)
  const res = await tx.commit()
  console.log(`done: ${res.results.map((r) => `${r.operation} ${r.id}`).join(', ')}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
