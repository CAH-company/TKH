import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Aktualność',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Tytuł', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      description: 'Kliknij „Generate”, aby utworzyć z tytułu.',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Data publikacji',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Kategoria',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'isPinned',
      title: 'Przypięta na górze',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'excerpt',
      title: 'Zajawka',
      description: 'Jedno–dwa zdania widoczne na liście aktualności.',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(300),
    }),
    defineField({ name: 'mainImage', title: 'Zdjęcie główne', type: 'imageWithAlt' }),
    defineField({ name: 'body', title: 'Treść', type: 'blockContent' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
    defineField({
      name: 'legacyUrl',
      title: 'Stary adres ze starej strony (opcjonalnie)',
      description:
        'Przy przenoszeniu starej aktualności wklej tu jej adres ze starej strony (np. https://www.tmhzk.krakow.pl/index.php/pl/13-aktualnosci/228-...). Dzięki temu stary link z Google i z publikacji będzie prowadził do nowej strony.',
      type: 'string',
      validation: (r) =>
        r.custom((v) =>
          !v || /^(https?:\/\/[^/\s]+)?\/[^\s]*$/.test(String(v).trim())
            ? true
            : 'Wklej cały adres ze starej strony albo samą ścieżkę zaczynającą się od /',
        ),
    }),
    defineField({
      name: 'migratedFrom',
      title: 'Stary adres (Joomla)',
      type: 'string',
      readOnly: true,
      hidden: ({ value }) => !value,
    }),
  ],
  orderings: [
    {
      title: 'Najnowsze',
      name: 'publishedDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', date: 'publishedAt', media: 'mainImage', pinned: 'isPinned' },
    prepare: ({ title, date, media, pinned }) => ({
      title: `${pinned ? '[Przypięte] ' : ''}${title ?? ''}`,
      subtitle: date ? new Date(date).toLocaleDateString('pl-PL') : 'brak daty',
      media,
    }),
  },
})
