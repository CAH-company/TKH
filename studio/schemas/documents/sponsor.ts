import { defineField, defineType } from 'sanity'

export const SPONSOR_TIERS = [
  { title: 'Członek wspierający', value: 'wspierajacy' },
  { title: 'Dawca w darze', value: 'dar' },
  { title: 'Partner', value: 'partner' },
] as const

export const sponsor = defineType({
  name: 'sponsor',
  title: 'Partner',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nazwa', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'imageWithAlt',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'url',
      title: 'Strona internetowa',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'tier',
      title: 'Poziom',
      type: 'string',
      options: { list: [...SPONSOR_TIERS], layout: 'radio' },
      initialValue: 'partner',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'order',
      title: 'Kolejność',
      description: 'Mniejsza liczba = wyżej na liście.',
      type: 'number',
      initialValue: 100,
    }),
    defineField({
      name: 'note',
      title: 'Krótki opis (opcjonalnie)',
      description: 'Np. informacja o rabacie. Pokazuje się pod logo na stronie Partnerzy.',
      type: 'text',
      rows: 2,
    }),
    defineField({ name: 'validFrom', title: 'Widoczny od', type: 'date' }),
    defineField({
      name: 'validTo',
      title: 'Widoczny do',
      type: 'date',
      validation: (r) =>
        r.custom((to, ctx) => {
          const from = (ctx.document as { validFrom?: string } | undefined)?.validFrom
          return from && to && to < from ? 'Data „do” musi być po dacie „od”' : true
        }),
    }),
    defineField({ name: 'isActive', title: 'Aktywny', type: 'boolean', initialValue: true }),
  ],
  orderings: [
    {
      title: 'Poziom i kolejność',
      name: 'tierOrder',
      by: [
        { field: 'tier', direction: 'asc' },
        { field: 'order', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { title: 'name', tier: 'tier', media: 'logo', active: 'isActive' },
    prepare: ({ title, tier, media, active }) => ({
      title,
      subtitle: `${tier ?? ''}${active === false ? ' · nieaktywny' : ''}`,
      media,
    }),
  },
})
