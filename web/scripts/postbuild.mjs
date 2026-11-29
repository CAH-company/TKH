/**
 * Runs after `next build` (see "build" in package.json). Works on the static export in ./out.
 *
 *  1. Map tiles in R2: when NEXT_PUBLIC_MAP_URL is set, krakow.pmtiles is removed from out/
 *     (Cloudflare Pages rejects files over 25 MiB) and that origin is added to connect-src in
 *     out/_headers, so the browser may fetch the tiles.
 *  2. Redirects for migrated news: every news item that has "legacyUrl" filled in Sanity gets
 *     a 301 from the old Joomla address to its new page, appended to out/_redirects.
 *
 * Only public values are used (the dataset is public), so no token is needed.
 */
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const OUT = new URL('../out/', import.meta.url)
const file = (name) => new URL(name, OUT)

// ---- 1. map tiles in R2
const mapUrl = process.env.NEXT_PUBLIC_MAP_URL
if (mapUrl) {
  const tiles = file('map/krakow.pmtiles')
  if (existsSync(tiles)) {
    rmSync(tiles)
    console.log('postbuild: removed map/krakow.pmtiles (served from', new URL(mapUrl).origin + ')')
  }
  const headers = file('_headers')
  if (existsSync(headers)) {
    const origin = new URL(mapUrl).origin
    const text = readFileSync(headers, 'utf8')
    if (!text.includes(origin)) {
      const next = text.replace(/connect-src 'self'/, `connect-src 'self' ${origin}`)
      if (next === text) console.warn("postbuild: connect-src 'self' not found in _headers, add the R2 origin by hand")
      else writeFileSync(headers, next)
    }
  }
}

// ---- 2. redirects for news migrated by the editors
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
if (projectId) {
  const query = encodeURIComponent(
    '*[_type == "post" && defined(slug.current) && defined(legacyUrl) && legacyUrl != ""]{ "slug": slug.current, legacyUrl }',
  )
  const res = await fetch(`https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}?query=${query}`)
  if (!res.ok) {
    console.warn('postbuild: could not read legacy URLs from Sanity (', res.status, ')')
  } else {
    const { result } = await res.json()
    const lines = []
    for (const { slug, legacyUrl } of result ?? []) {
      let path
      try {
        path = new URL(String(legacyUrl).trim(), 'http://x').pathname.replace(/\/+$/, '')
      } catch {
        continue
      }
      if (!path.startsWith('/') || path === '' || /\s/.test(path)) continue
      lines.push(`${path} /aktualnosci/${slug}/ 301`)
    }
    const target = file('_redirects')
    if (lines.length && existsSync(target)) {
      const existing = readFileSync(target, 'utf8')
      const fresh = lines.filter((l) => !existing.includes(l.split(' ')[0] + ' '))
      if (fresh.length) {
        writeFileSync(target, `${existing.trimEnd()}\n# from Sanity (legacyUrl)\n${fresh.join('\n')}\n`)
      }
      console.log(`postbuild: ${fresh.length} redirect(s) from Sanity added`)
    }
  }
}
