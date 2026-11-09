import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { CACHE_DIR, OLD_ORIGIN, UA } from './config'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Polite, cached GET (cache makes reruns cheap and offline-friendly). */
export async function get(pathOrUrl: string): Promise<string> {
  const url = new URL(pathOrUrl, OLD_ORIGIN).toString()
  const file = new URL(`html/${hash(url)}.html`, CACHE_DIR)
  try {
    return await readFile(file, 'utf8')
  } catch {}
  await sleep(400)
  const res = await fetch(url, { headers: { 'user-agent': UA } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const text = await res.text()
  await mkdir(new URL('html/', CACHE_DIR), { recursive: true })
  await writeFile(file, text)
  return text
}

export const hash = (s: string) => createHash('sha1').update(s).digest('hex').slice(0, 16)

/** Deterministic Sanity _id from the original URL → idempotent imports. */
export const idFor = (type: string, oldPath: string) => `${type}-${hash(oldPath)}`

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 96)

export async function writeJson(name: string, data: unknown) {
  await mkdir(CACHE_DIR, { recursive: true })
  await writeFile(new URL(name, CACHE_DIR), JSON.stringify(data, null, 2))
}
export async function readJson<T>(name: string): Promise<T> {
  return JSON.parse(await readFile(new URL(name, CACHE_DIR), 'utf8')) as T
}
