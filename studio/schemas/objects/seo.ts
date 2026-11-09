import { defineField, defineType } from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Tytuł w wyszukiwarce',
      type: 'string',
      validation: (r) => r.max(70).warning('Najlepiej do 70 znaków'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Opis w wyszukiwarce',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(160).warning('Najlepiej do 160 znaków'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Obraz do udostępnień (1200×630)',
      type: 'imageWithAlt',
    }),
  ],
})
