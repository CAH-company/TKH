import { defineField, defineType } from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Wydarzenie',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tytuł', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'date',
      title: 'Data i godzina',
      type: 'datetime',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'location', title: 'Miejsce', type: 'string' }),
    defineField({ name: 'description', title: 'Opis', type: 'blockContent' }),
  ],
  orderings: [{ title: 'Data', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
})
