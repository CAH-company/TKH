import { defineField, defineType } from 'sanity'

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Zdjęcie w galerii',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Zdjęcie',
      type: 'imageWithAlt',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Krótki podpis',
      type: 'string',
      validation: (r) => r.max(160).warning('Krótszy podpis lepiej wygląda.'),
    }),
    defineField({
      name: 'date',
      title: 'Data wydarzenia (opcjonalnie)',
      type: 'date',
    }),
    defineField({
      name: 'order',
      title: 'Kolejność',
      description: 'Mniejsza liczba = wyżej. Przy równych liczbach wyżej są nowsze daty.',
      type: 'number',
      initialValue: 100,
    }),
  ],
  orderings: [{ title: 'Kolejność', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'caption', media: 'image', date: 'date' },
    prepare: ({ title, media, date }) => ({
      title: title || 'Bez podpisu',
      subtitle: date,
      media,
    }),
  },
})
