import { defineField, defineType } from 'sanity'

export const placeCategory = defineType({
  name: 'placeCategory',
  title: 'Kategoria miejsc',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nazwa',
      description: 'Np. Kawiarnie, Muzea, Zabytki.',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      description: 'Kliknij „Generate”, aby utworzyć z nazwy.',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'color',
      title: 'Kolor pinezki',
      description: 'Kolor w formacie #rrggbb, np. #9a3b26. Domyślnie ceglasty.',
      type: 'string',
      initialValue: '#9a3b26',
      validation: (r) =>
        r.custom((v) =>
          !v || /^#[0-9a-fA-F]{6}$/.test(v) ? true : 'Podaj kolor w formacie #rrggbb, np. #9a3b26',
        ),
    }),
    defineField({
      name: 'icon',
      title: 'Ikona (opcjonalnie)',
      description: 'Jeden znak lub emoji wyświetlany obok nazwy kategorii.',
      type: 'string',
      validation: (r) => r.max(4),
    }),
    defineField({
      name: 'order',
      title: 'Kolejność',
      description: 'Mniejsza liczba = wyżej na liście filtrów.',
      type: 'number',
      initialValue: 100,
    }),
  ],
  orderings: [
    { title: 'Kolejność', name: 'order', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', color: 'color', icon: 'icon' },
    prepare: ({ title, color, icon }) => ({
      title: `${icon ? `${icon} ` : ''}${title}`,
      subtitle: color,
    }),
  },
})
