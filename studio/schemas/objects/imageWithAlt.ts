import { defineField, defineType } from 'sanity'

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Obraz',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Tekst alternatywny',
      description: 'Krótki opis obrazu dla osób niewidomych i wyszukiwarek. Wymagany.',
      type: 'string',
      validation: (r) =>
        r.custom((alt, ctx) => {
          const parent = ctx.parent as { asset?: unknown } | undefined
          return parent?.asset && !alt ? 'Opis obrazu jest wymagany' : true
        }),
    }),
    defineField({ name: 'caption', title: 'Podpis (opcjonalnie)', type: 'string' }),
  ],
})
