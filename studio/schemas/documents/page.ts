import { defineField, defineType } from 'sanity'

const RESERVED = [
  'aktualnosci',
  'wydawnictwo',
  'partnerzy',
  'kontakt',
  'konkursy',
  'galeria',
  'mapa',
  'miejsca',
  '404',
]

export const page = defineType({
  name: 'page',
  title: 'Strona',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tytuł', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      description: 'Np. „o-towarzystwie” → /o-towarzystwie',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) =>
        r
          .required()
          .custom((slug) =>
            slug?.current && RESERVED.includes(slug.current)
              ? 'Ten adres jest zarezerwowany'
              : true,
          ),
    }),
    defineField({
      name: 'showInMenu',
      title: 'Pokaż w menu',
      type: 'boolean',
      hidden: true,
      initialValue: false,
    }),
    defineField({
      name: 'menuOrder',
      title: 'Kolejność w menu',
      type: 'number',
      initialValue: 100,
      hidden: true,
    }),
    defineField({
      name: 'heroImage',
      title: 'Grafika na górze strony',
      description:
        'Opcjonalna duża grafika nad treścią, np. harmonogram odczytów na dany miesiąc (z Canvy). Wystarczy ją podmienić, żeby zaktualizować stronę.',
      type: 'imageWithAlt',
    }),
    defineField({ name: 'body', title: 'Treść', type: 'blockContent' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    defineField({
      name: 'migratedFrom',
      title: 'Stary adres (Joomla)',
      type: 'string',
      readOnly: true,
      hidden: ({ value }) => !value,
    }),
  ],
})
