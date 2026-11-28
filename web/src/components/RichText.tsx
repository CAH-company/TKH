import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { Body, SanityImage } from '@/lib/types'
import { LuFileText } from 'react-icons/lu'
import { SanityImg } from './SanityImg'
import { t } from '@/lib/dict'

const isExternal = (href: string) => /^https?:\/\//.test(href)

const components: PortableTextComponents = {
  types: {
    imageWithAlt: ({ value }: { value: SanityImage }) => (
      <figure>
        <SanityImg
          image={value}
          width={1200}
          sizes="(min-width: 768px) 68ch, 100vw"
          className="h-auto w-full rounded-sm"
        />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
    simpleTable: ({
      value,
    }: {
      value: { caption?: string; hasHeader?: boolean; rows?: { _key: string; cells?: string[] }[] }
    }) => {
      const rows = value.rows ?? []
      const head = value.hasHeader !== false ? rows[0] : undefined
      const bodyRows = head ? rows.slice(1) : rows
      return (
        <div className="table-wrap">
          <table>
            {value.caption && <caption>{value.caption}</caption>}
            {head && (
              <thead>
                <tr>
                  {(head.cells ?? []).map((c, i) => (
                    <th key={i} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {bodyRows.map((r) => (
                <tr key={r._key}>
                  {(r.cells ?? []).map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    },
    fileAttachment: ({ value }: { value: { title?: string; url?: string } }) =>
      value.url ? (
        <p>
          <a href={value.url} className="btn-ghost" download>
            <LuFileText aria-hidden className="h-5 w-5" />
            {value.title ?? t.downloadPdf}
          </a>
        </p>
      ) : null,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? '#'
      return isExternal(href) ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
          <span className="sr-only"> {t.opensInNewTab}</span>
        </a>
      ) : (
        <a href={href}>{children}</a>
      )
    },
  },
}

/** CMS content is rendered ONLY via Portable Text – never as raw HTML. */
export function RichText({ value }: { value?: Body }) {
  if (!value?.length) return null
  return (
    <div className="prose-cms">
      <PortableText value={value} components={components} />
    </div>
  )
}
