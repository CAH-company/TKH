import { defineArrayMember, defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Ustawienia strony',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nazwa Towarzystwa',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'shortName', title: 'Skrót', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'imageWithAlt' }),
    defineField({ name: 'address', title: 'Adres', type: 'text', rows: 3 }),
    defineField({ name: 'email', title: 'E-mail', type: 'string', validation: (r) => r.email() }),
    defineField({ name: 'phone', title: 'Telefon', type: 'string' }),
    defineField({ name: 'officeHours', title: 'Godziny dyżurów', type: 'text', rows: 3 }),
    defineField({ name: 'nip', title: 'NIP', type: 'string' }),
    defineField({ name: 'bankAccount', title: 'Numer konta bankowego', type: 'string' }),
    defineField({ name: 'mapUrl', title: 'Link do mapy', type: 'url' }),
    defineField({
      name: 'heritageHub',
      title: 'Europa Nostra Heritage Hub w Krakowie',
      description: 'Wyróżniony blok na stronie głównej (logo + link).',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Tytuł bloku', type: 'string' }),
        defineField({ name: 'text', title: 'Krótki opis', type: 'text', rows: 3 }),
        defineField({ name: 'logo', title: 'Logo', type: 'imageWithAlt' }),
        defineField({
          name: 'url',
          title: 'Adres strony',
          type: 'url',
          validation: (r) => r.uri({ scheme: ['http', 'https'] }),
        }),
      ],
    }),
    defineField({
      name: 'social',
      title: 'Media społecznościowe',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'label',
              title: 'Nazwa (np. Facebook)',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'url',
              title: 'Adres',
              type: 'url',
              validation: (r) => r.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({ name: 'footerText', title: 'Tekst w stopce', type: 'text', rows: 3 }),
    defineField({ name: 'seo', title: 'Domyślne SEO', type: 'seo' }),
  ],
})
