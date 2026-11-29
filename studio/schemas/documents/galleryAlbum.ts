import { defineArrayMember, defineField, defineType } from 'sanity'

export const galleryAlbum = defineType({
  name: 'galleryAlbum',
  title: 'Album w galerii',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nazwa albumu',
      description: 'Np. „Walne Zgromadzenie 2026”.',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'date', title: 'Data wydarzenia', type: 'date' }),
    defineField({ name: 'description', title: 'Krótki opis (opcjonalnie)', type: 'text', rows: 3 }),
    defineField({
      name: 'images',
      title: 'Zdjęcia',
      description:
        'Przeciągnij tu wiele zdjęć naraz. Podpis i opis dla osób niewidzących są opcjonalne (bez opisu użyjemy nazwy albumu).',
      type: 'array',
      options: { layout: 'grid' },
      of: [
        defineArrayMember({
          type: 'image',
          name: 'photo',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'caption', title: 'Podpis', type: 'string' }),
            defineField({ name: 'alt', title: 'Opis dla osób niewidzących', type: 'string' }),
          ],
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'cover',
      title: 'Zdjęcie okładki (opcjonalnie)',
      description: 'Gdy puste, okładką jest pierwsze zdjęcie.',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  orderings: [{ title: 'Najnowsze', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', date: 'date', media: 'images.0', count: 'images' },
    prepare: ({ title, date, media, count }) => ({
      title,
      subtitle: `${count?.length ?? 0} zdjęć${date ? ` · ${date}` : ''}`,
      media,
    }),
  },
})
