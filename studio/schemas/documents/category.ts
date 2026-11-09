import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Kategoria',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Nazwa', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
  ],
})
