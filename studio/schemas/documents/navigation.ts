import { defineArrayMember, defineField, defineType } from 'sanity'

/** Built-in sections that are not regular CMS pages. */
export const SECTIONS = [
  { title: 'Aktualności', value: '/aktualnosci/' },
  { title: 'Wydawnictwo (lista)', value: '/wydawnictwo/' },
  { title: 'Konkursy', value: '/konkursy/' },
  { title: 'Galeria', value: '/galeria/' },
  { title: 'Mapa', value: '/mapa/' },
  { title: 'Partnerzy', value: '/partnerzy/' },
  { title: 'Kontakt', value: '/kontakt/' },
]

const targetFields = [
  defineField({
    name: 'page',
    title: 'Strona z panelu',
    description: 'Np. Historia, Statut. Wybierz jedną z trzech możliwości: stronę, dział albo adres.',
    type: 'reference',
    to: [{ type: 'page' }],
  }),
  defineField({
    name: 'section',
    title: 'Dział serwisu',
    type: 'string',
    options: { list: SECTIONS },
  }),
  defineField({
    name: 'url',
    title: 'Inny adres (np. link zewnętrzny)',
    type: 'url',
    validation: (r) => r.uri({ scheme: ['http', 'https'] }),
  }),
]

type Target = { page?: unknown; section?: unknown; url?: unknown }
const targetCount = (v?: Target) => [v?.page, v?.section, v?.url].filter(Boolean).length

const preview = {
  select: { title: 'label', page: 'page.title', section: 'section', url: 'url', kids: 'children' },
  prepare: ({
    title,
    page,
    section,
    url,
    kids,
  }: {
    title?: string
    page?: string
    section?: string
    url?: string
    kids?: unknown[]
  }) => ({
    title,
    subtitle: kids?.length
      ? `Rozwijane menu: ${kids.length} pozycji`
      : (page && `Strona: ${page}`) || section || url || 'Brak celu',
  }),
}

const navLink = defineArrayMember({
  type: 'object',
  name: 'navLink',
  title: 'Pozycja menu',
  fields: [
    defineField({ name: 'label', title: 'Napis w menu', type: 'string', validation: (r) => r.required() }),
    ...targetFields,
  ],
  validation: (r) =>
    r.custom((v) => (targetCount(v as Target) === 1 ? true : 'Wybierz dokładnie jeden cel linku.')),
  preview,
})

const navEntry = defineArrayMember({
  type: 'object',
  name: 'navEntry',
  title: 'Pozycja główna',
  fields: [
    defineField({ name: 'label', title: 'Napis w menu', type: 'string', validation: (r) => r.required() }),
    ...targetFields.map((f) => ({ ...f, description: 'Pomiń, jeśli ta pozycja ma rozwijane menu.' })),
    defineField({
      name: 'children',
      title: 'Rozwijane menu (opcjonalnie)',
      description: 'Jeśli dodasz tu pozycje, napis w menu otworzy listę zamiast przenosić na stronę.',
      type: 'array',
      of: [navLink],
    }),
  ],
  validation: (r) =>
    r.custom((v) => {
      const e = v as (Target & { children?: unknown[] }) | undefined
      const n = targetCount(e)
      if (e?.children?.length) return n === 0 ? true : 'Pozycja z rozwijanym menu nie ma własnego celu.'
      return n === 1 ? true : 'Wybierz dokładnie jeden cel linku albo dodaj rozwijane menu.'
    }),
  preview,
})

export const navigation = defineType({
  name: 'navigation',
  title: 'Menu główne',
  type: 'document',
  fields: [
    defineField({
      name: 'entries',
      title: 'Pozycje menu',
      description: 'Kolejność tutaj jest kolejnością na stronie. Przeciągaj pozycje, żeby ją zmienić.',
      type: 'array',
      of: [navEntry],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: 'Menu główne' }) },
})
