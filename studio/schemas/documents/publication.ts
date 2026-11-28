import { defineField, defineType } from 'sanity'

export const publication = defineType({
  name: 'publication',
  title: 'Publikacja',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tytuł', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      type: 'slug',
      options: { source: (doc) => `${doc.title ?? ''} ${doc.volume ?? ''}` },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'series',
      title: 'Seria',
      type: 'string',
      options: {
        list: [
          'Rocznik Krakowski',
          'Biblioteka Krakowska',
          'Fontes Cracovienses',
          'Kraków dawniej i dziś',
          'Kraków w dziejach narodu',
          'Inne',
        ],
      },
    }),
    defineField({
      name: 'order',
      title: 'Kolejność na liście',
      description: 'Mniejsza liczba = wyżej.',
      type: 'number',
      initialValue: 100,
    }),
    defineField({ name: 'volume', title: 'Tom', type: 'string' }),
    defineField({
      name: 'year',
      title: 'Rok',
      type: 'number',
      validation: (r) => r.integer().min(1890),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Wyróżniona na stronie głównej',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'cover', title: 'Okładka', type: 'imageWithAlt' }),
    defineField({ name: 'description', title: 'Opis', type: 'blockContent' }),
    defineField({
      name: 'pdf',
      title: 'Plik PDF',
      type: 'file',
      options: { accept: '.pdf,application/pdf' },
    }),
    defineField({
      name: 'externalUrl',
      title: 'Link zewnętrzny',
      description: 'Np. strona tomu na journals.akademicka.pl',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  orderings: [
    { title: 'Rok (najnowsze)', name: 'yearDesc', by: [{ field: 'year', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', volume: 'volume', year: 'year', media: 'cover' },
    prepare: ({ title, volume, year, media }) => ({
      title,
      subtitle: [volume && `t. ${volume}`, year].filter(Boolean).join(' · '),
      media,
    }),
  },
})
