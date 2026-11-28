/**
 * Step 2: import .cache/crawl.json into Sanity (idempotent – deterministic _ids, createOrReplace).
 *   pnpm --filter migrate import-content [--dry-run] [--only=slug1,slug2]
 * Token: Sanity → API → Tokens → "Editor". Keep it in .env.local only. Delete it after migration.
 */
import { config } from 'dotenv'
import { createClient, type SanityClient } from '@sanity/client'
import { htmlToBlocks } from '@sanity/block-tools'
import { Schema } from '@sanity/schema'
import { JSDOM } from 'jsdom'
import { OLD_ORIGIN } from './config'
import { idFor, readJson, slugify } from './lib'
import type { CrawledItem } from './crawl'

config({ path: ['../../.env.local', '.env.local'] })
const dryRun = process.argv.includes('--dry-run')
const onlyArg = process.argv.find((a) => a.startsWith('--only='))
const only = onlyArg ? new Set(onlyArg.slice(7).split(',')) : null

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const token = process.env.SANITY_WRITE_TOKEN
if (!dryRun && (!projectId || !token)) {
  console.error('Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN in .env.local')
  process.exit(1)
}
const client: SanityClient = createClient({
  projectId: projectId ?? 'dry-run',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

// Minimal mirror of studio/schemas/objects/blockContent.ts – only what block-tools needs.
const blockContentType = Schema.compile({
  name: 'migration',
  types: [
    {
      name: 'blockContent',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: ['normal', 'h2', 'h3', 'h4', 'blockquote'].map((value) => ({
            title: value,
            value,
          })),
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Em', value: 'em' },
            ],
            annotations: [
              { name: 'link', type: 'object', fields: [{ name: 'href', type: 'url' }] },
            ],
          },
        },
        { name: 'imageWithAlt', type: 'image', fields: [{ name: 'alt', type: 'string' }] },
        {
          name: 'simpleTable',
          type: 'object',
          fields: [
            { name: 'hasHeader', type: 'boolean' },
            { name: 'rows', type: 'array', of: [{ type: 'object', name: 'tableRow', fields: [{ name: 'cells', type: 'array', of: [{ type: 'string' }] }] }] },
          ],
        },
      ],
    },
  ],
}).get('blockContent') as Parameters<typeof htmlToBlocks>[1]

const abs = (src: string) => new URL(src, OLD_ORIGIN).toString()
const isOldAsset = (u: string) => u.startsWith(OLD_ORIGIN) || u.startsWith('/')

/** Clean Joomla/Facebook copy-paste noise before conversion. */
function clean(html: string) {
  const dom = new JSDOM(html)
  const doc = dom.window.document
  // Facebook emoji images → plain emoji text
  doc
    .querySelectorAll('img[src*="emoji.php"]')
    .forEach((img) => img.replaceWith(doc.createTextNode(img.getAttribute('alt') ?? '')))
  doc.querySelectorAll('[style]').forEach((el) => el.removeAttribute('style'))
  doc.querySelectorAll('script, style, iframe').forEach((el) => el.remove())
  // Old article titles are h2; inside body headings start at h2 anyway → keep h1 as h2
  doc.querySelectorAll('h1').forEach((h) => (h.outerHTML = `<h2>${h.innerHTML}</h2>`))
  return doc.body.innerHTML
}

let currentTitle = ''

type Pending = { images: Map<string, string>; files: Map<string, string> }

function toBlocks(html: string, pending: Pending) {
  return htmlToBlocks(clean(html), blockContentType, {
    parseHtml: (h) => new JSDOM(h).window.document,
    rules: [
      {
        deserialize(el, _next, block) {
          if ((el as Element).tagName?.toLowerCase() !== 'table') return undefined
          const text = (n: Element) => (n.textContent ?? '').replace(/\s+/g, ' ').trim()
          const rows = Array.from((el as Element).querySelectorAll('tr'))
            .map((tr) => ({
              _type: 'tableRow',
              _key: Math.random().toString(36).slice(2, 12),
              cells: Array.from(tr.children)
                .filter((c) => /^t[dh]$/i.test(c.tagName))
                .map((c) => text(c).replace(/^-$/, '–')),
            }))
            .filter((r) => r.cells.some(Boolean))
          if (!rows.length) return undefined
          return block({ _type: 'simpleTable', hasHeader: true, rows } as never)
        },
      },
      {
        deserialize(el, _next, block) {
          if ((el as Element).tagName?.toLowerCase() !== 'img') return undefined
          const img = el as HTMLImageElement
          const src = img.getAttribute('src')
          if (!src) return undefined
          const url = abs(src)
          pending.images.set(url, '')
          return block({
            _type: 'imageWithAlt',
            _tmpUrl: url,
            alt: img.getAttribute('alt') || `Zdjęcie: ${currentTitle}`,
          } as never)
        },
      },
    ],
  })
}

const assetCache = new Map<string, { _id: string; url: string }>()
async function upload(kind: 'image' | 'file', url: string) {
  const hit = assetCache.get(url)
  if (hit) return hit
  if (dryRun) return { _id: `dry-${url}`, url }
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const filename = decodeURIComponent(url.split('/').pop() ?? 'file')
  // Sanity dedupes identical files by content hash, so re-runs don't duplicate assets.
  const asset = dryRun
    ? { _id: `dry-${filename}`, url }
    : await client.assets.upload(kind, buf, { filename, source: { name: 'joomla', id: url, url } })
  assetCache.set(url, asset)
  return asset
}

/** Replace temp image placeholders and rewrite links to old PDFs to uploaded Sanity files. */
async function resolveAssets(blocks: Record<string, unknown>[]) {
  const out = []
  for (const b of blocks) {
    if (b._type === 'imageWithAlt' && typeof b._tmpUrl === 'string') {
      try {
        const asset = await upload('image', b._tmpUrl)
        out.push({
          _type: 'imageWithAlt',
          _key: b._key,
          alt: b.alt,
          asset: { _type: 'reference', _ref: asset._id },
        })
      } catch (e) {
        console.warn(`  ! image ${b._tmpUrl}: ${(e as Error).message}`)
      }
      continue
    }
    const markDefs = (b.markDefs as { _type: string; href?: string }[] | undefined) ?? []
    for (const m of markDefs) {
      if (m._type !== 'link' || !m.href) continue
      const href = m.href
      if (/\.(pdf|docx?|xlsx?|zip)($|\?)/i.test(href) && isOldAsset(href)) {
        try {
          m.href = (await upload('file', abs(href))).url
        } catch (e) {
          console.warn(`  ! pdf ${href}: ${(e as Error).message}`)
        }
      } else if (href.startsWith('/index.php/')) {
        m.href = href // rewritten by redirects.json on the new site
      }
    }
    out.push(b)
  }
  return out
}

async function main() {
  const items = await readJson<CrawledItem[]>('crawl.json')
  const usedSlugs = new Set<string>()
  const tx = client.transaction()
  for (const item of items) {
    if (only && !only.has(item.newSlug ?? '')) continue
    currentTitle = item.title
    const pending: Pending = { images: new Map(), files: new Map() }
    const body = await resolveAssets(
      toBlocks(item.html, pending) as unknown as Record<string, unknown>[],
    )
    let slug =
      item.newSlug ??
      (slugify(item.oldPath.split('/').pop()!.replace(/^\d+-/, '')) || slugify(item.title))
    while (usedSlugs.has(slug)) slug += '-2'
    usedSlugs.add(slug)

    const _id = idFor(item.kind, item.oldPath)
    const base = {
      _id,
      title: item.title || 'TODO: tytuł',
      slug: { _type: 'slug', current: slug },
      body,
      migratedFrom: item.oldPath,
    }

    if (item.kind === 'post') {
      let mainImage
      if (item.image) {
        try {
          const a = await upload('image', abs(item.image))
          mainImage = {
            _type: 'imageWithAlt',
            alt: `TODO: opis – ${item.title}`,
            asset: { _type: 'reference', _ref: a._id },
          }
        } catch (e) {
          console.warn(`  ! cover ${item.image}: ${(e as Error).message}`)
        }
      }
      tx.createOrReplace({
        ...base,
        _type: 'post',
        publishedAt: item.publishedAt ?? '2000-01-01T00:00:00Z',
        mainImage,
        isPinned: false,
      })
    } else if (item.kind === 'publication') {
      const { body: description, ...rest } = base
      tx.createOrReplace({
        ...rest,
        _type: 'publication',
        title: item.series ?? base.title,
        series: item.series,
        order: item.order ?? 100,
        description,
        isFeatured: true,
      })
    } else if (item.kind === 'contest') {
      tx.createOrReplace({ ...base, _type: 'contest', status: 'archive' })
    } else {
      tx.createOrReplace({ ...base, _type: 'page', showInMenu: false })
    }
    console.log(`${item.kind} ${slug}`)
  }
  if (dryRun) {
    console.log(`[dry-run] ${items.length} documents prepared, nothing written.`)
    return
  }
  await tx.commit({ visibility: 'async' })
  console.log(`Imported ${items.length} documents.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
