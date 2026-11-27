import { defineField, defineType } from 'sanity'

export const placeCategory = defineType({
  name: 'placeCategory',
  title: 'Etykieta znacznika',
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
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Ceglasty', value: '#9a3b26' },
          { title: 'Niebieski', value: '#2f5d7c' },
          { title: 'Zielony', value: '#5a7a3a' },
          { title: 'Fioletowy', value: '#6b4a7c' },
          { title: 'Złoty', value: '#a8761a' },
          { title: 'Szary', value: '#55504a' },
        ],
      },
      initialValue: '#9a3b26',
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
      description: 'Mniejsza liczba = wyżej na liście filtrów na stronie.',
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
