import { defineField, defineType } from 'sanity'

/** Texts of the home page that editors can change. Everything else on it comes from other sections. */
export const homePage = defineType({
  name: 'homePage',
  title: 'Strona główna',
  type: 'document',
  fields: [
    defineField({
      name: 'heroLead',
      title: 'Zdanie pod nazwą Towarzystwa',
      description: 'Krótki opis na samej górze strony. Gdy puste, strona użyje opisu z ustawień SEO.',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(220).warning('Krócej czyta się łatwiej.'),
    }),
    defineField({
      name: 'readingsTitle',
      title: 'Odczyty: nagłówek sekcji',
      type: 'string',
      initialValue: 'Odczyty wtorkowe',
    }),
    defineField({
      name: 'readingsText',
      title: 'Odczyty: tekst',
      description: 'Grafikę z harmonogramem podmieniasz w „Działalność → Odczyty wtorkowe”.',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'readingsButton',
      title: 'Odczyty: napis na przycisku',
      type: 'string',
      initialValue: 'Zobacz harmonogram',
    }),
    defineField({
      name: 'visitUsLead',
      title: 'Sekcja „Odwiedź nas”: tekst',
      description: 'Linki do YouTube i Instagrama ustawiasz w „Ustawienia strony”.',
      type: 'text',
      rows: 2,
    }),
    defineField({ name: 'seo', title: 'Wyszukiwarki (strona główna)', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Strona główna' }) },
})
