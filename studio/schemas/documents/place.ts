import { defineField, defineType } from 'sanity'
import { GeopointInput } from '../../components/GeopointInput'
import { isNearKrakow } from '../../components/map-config'

export const place = defineType({
  name: 'place',
  title: 'Znacznik na mapie',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nazwa', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Adres (slug)',
      description: 'Kliknij „Generate”, aby utworzyć z nazwy.',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Etykieta',
      description: 'Rodzaj miejsca, np. Zabytki, Muzea, Kawiarnie. Decyduje o kolorze pinezki.',
      type: 'reference',
      to: [{ type: 'placeCategory' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'location',
      title: 'Lokalizacja na mapie',
      description:
        'Kliknij na mapie albo przeciągnij pinezkę. Współrzędne możesz też wpisać ręcznie.',
      type: 'geopoint',
      components: { input: GeopointInput },
      validation: (r) =>
        r.required().custom((v) => {
          const g = v as { lat?: number; lng?: number } | undefined
          if (!g || g.lat == null || g.lng == null) return true // "required" reports this
          return isNearKrakow(g.lat, g.lng) ? true : 'Punkt leży poza okolicą Krakowa. Sprawdź współrzędne.'
        }),
    }),
    defineField({ name: 'address', title: 'Adres', type: 'string' }),
    defineField({
      name: 'teaser',
      title: 'Krótki opis do dymka',
      description: 'Max 200 znaków. Widoczny po kliknięciu pinezki.',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(200).warning('Krótszy opis lepiej mieści się w dymku.'),
    }),
    defineField({
      name: 'body',
      title: 'Pełny opis',
      description: 'Treść podstrony miejsca.',
      type: 'blockContent',
    }),
    defineField({
      name: 'mainImage',
      title: 'Zdjęcie główne',
      description: 'Opcjonalne, ale zalecane – pokazuje się w dymku na mapie.',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'gallery',
      title: 'Galeria',
      type: 'array',
      of: [{ type: 'imageWithAlt' }],
    }),
    defineField({
      name: 'openingHours',
      title: 'Godziny otwarcia',
      description: 'Zwykły tekst, np. „pon.–pt. 9–17”. Nowa linia = nowy wiersz.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'website',
      title: 'Strona internetowa',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({ name: 'phone', title: 'Telefon', type: 'string' }),
    defineField({
      name: 'isFeatured',
      title: 'Wyróżnione',
      description: 'Wyróżnione miejsca są na początku listy.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isPublished',
      title: 'Opublikowane na stronie',
      description: 'Odznacz, aby ukryć miejsce bez usuwania.',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'name', category: 'category.title', media: 'mainImage', hidden: 'isPublished' },
    prepare: ({ title, category, media, hidden }) => ({
      title,
      subtitle: `${category ?? 'bez etykiety'}${hidden === false ? ' · ukryte' : ''}`,
      media,
    }),
  },
})
