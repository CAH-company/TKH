import { defineField, defineType } from 'sanity'

export const contest = defineType({
  name: 'contest',
  title: 'Konkurs',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tytuł', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      description: 'Trwające są na górze strony Konkursy, archiwalne niżej.',
      type: 'string',
      options: {
        list: [
          { title: 'Trwający', value: 'current' },
          { title: 'Archiwalny', value: 'archive' },
        ],
        layout: 'radio',
      },
      initialValue: 'current',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'date',
      title: 'Data (np. rozpoczęcia lub rozstrzygnięcia)',
      type: 'date',
    }),
    defineField({ name: 'image', title: 'Grafika / plakat', type: 'imageWithAlt' }),
    defineField({ name: 'excerpt', title: 'Krótki opis', type: 'text', rows: 3 }),
    defineField({ name: 'body', title: 'Treść (regulamin, wyniki…)', type: 'blockContent' }),
    defineField({
      name: 'migratedFrom',
      title: 'Stary adres (Joomla)',
      type: 'string',
      readOnly: true,
      hidden: ({ value }) => !value,
    }),
  ],
  orderings: [
    { title: 'Data (najnowsze)', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', status: 'status', media: 'image' },
    prepare: ({ title, status, media }) => ({
      title,
      subtitle: status === 'archive' ? 'archiwalny' : 'trwający',
      media,
    }),
  },
})
