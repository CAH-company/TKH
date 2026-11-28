/**
 * Step 1: crawl the old Joomla site into .cache/crawl.json (no writes to Sanity).
 *   pnpm --filter migrate crawl [--pages-only]
 */
import * as cheerio from 'cheerio'
import { CONTESTS, LIST_PATH, SERIES_PAGES, STATIC_PAGES } from './config'
import { get, writeJson } from './lib'

export type CrawledItem = {
  kind: 'post' | 'page' | 'publication' | 'contest'
  oldPath: string
  title: string
  html: string
  publishedAt?: string
  image?: string
  newSlug?: string
  series?: string
  order?: number
}

const ARTICLE_RE = /^\/index\.php\/pl\/\d+-[\w-]+\/(\d+)-([\w-]+)$/

async function listArticlePaths() {
  const paths = new Map<string, { image?: string }>()
  for (let start = 0; ; start += 4) {
    const $ = cheerio.load(await get(`${LIST_PATH}?start=${start}`))
    const before = paths.size
    $('[itemprop="blogPost"]').each((_, el) => {
      const href = $(el).find('a[itemprop="url"], .readmore a, .item-title a').first().attr('href')
      if (!href || !ARTICLE_RE.test(href)) return
      paths.set(href, { image: $(el).find('.item-image img').attr('src') })
    })
    console.log(`list start=${start}: +${paths.size - before}`)
    if (paths.size === before) break
  }
  return paths
}

/** Joomla article pages don't show dates – take them from the RSS feed (paged by 4, like the blog). */
async function datesFromRss() {
  const dates = new Map<string, string>()
  for (let start = 0; ; start += 4) {
    const $ = cheerio.load(await get(`${LIST_PATH}?format=feed&type=rss&start=${start}`), {
      xmlMode: true,
    })
    const before = dates.size
    $('item').each((_, el) => {
      const link = new URL($(el).find('link').text()).pathname
      const d = $(el).find('pubDate').text()
      if (d) dates.set(link, new Date(d).toISOString())
    })
    if (dates.size === before) break
  }
  return dates
}

function extract(html: string) {
  const $ = cheerio.load(html)
  const root = $('.item-page').first()
  const title = root
    .find('.page-header h2, .page-header h1, [itemprop="headline"], [itemprop="name"]')
    .first()
    .text()
    .trim()
  const body = root.find('[itemprop="articleBody"]').first()
  return { title, html: (body.length ? body : root).html() ?? '' }
}

const pagesOnly = process.argv.includes('--pages-only')

async function main() {
  const items: CrawledItem[] = []
  const [list, dates] = pagesOnly
    ? [new Map<string, { image?: string }>(), new Map<string, string>()]
    : await Promise.all([listArticlePaths(), datesFromRss()])

  for (const [oldPath, meta] of list) {
    const { title, html } = extract(await get(oldPath))
    const publishedAt = dates.get(oldPath)
    if (!publishedAt)
      console.warn(`! no date for ${oldPath} (TODO: set manually or from DB export)`)
    items.push({ kind: 'post', oldPath, title, html, publishedAt, image: meta.image })
  }
  for (const [oldPath, newSlug] of Object.entries(STATIC_PAGES)) {
    try {
      const { title, html } = extract(await get(oldPath))
      items.push({ kind: 'page', oldPath, title, html, newSlug })
    } catch (e) {
      console.warn(`! page ${oldPath}: ${(e as Error).message}`)
    }
  }
  for (const s of SERIES_PAGES) {
    try {
      const { title, html } = extract(await get(s.path))
      items.push({ kind: 'publication', oldPath: s.path, title, html, newSlug: s.slug, series: s.series, order: s.order })
    } catch (e) {
      console.warn(`! series ${s.path}: ${(e as Error).message}`)
    }
  }
  for (const c of CONTESTS) {
    try {
      const { title, html } = extract(await get(c.path))
      items.push({ kind: 'contest', oldPath: c.path, title, html, newSlug: c.slug })
    } catch (e) {
      console.warn(`! contest ${c.path}: ${(e as Error).message}`)
    }
  }
  await writeJson('crawl.json', items)
  console.log(
    `Saved ${items.filter((i) => i.kind === 'post').length} posts, ${items.filter((i) => i.kind === 'page').length} pages → .cache/crawl.json`,
  )
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
