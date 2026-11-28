import { defineArrayMember, defineField, defineType } from 'sanity'

/** Prosta tabela (np. cennik). Pierwszy wiersz może być nagłówkiem. */
export const simpleTable = defineType({
  name: 'simpleTable',
  title: 'Tabela',
  type: 'object',
  fields: [
    defineField({ name: 'caption', title: 'Podpis tabeli (opcjonalnie)', type: 'string' }),
    defineField({
      name: 'hasHeader',
      title: 'Pierwszy wiersz to nagłówek',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'rows',
      title: 'Wiersze',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tableRow',
          fields: [
            defineField({
              name: 'cells',
              title: 'Komórki',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
            }),
          ],
          preview: {
            select: { cells: 'cells' },
            prepare: ({ cells }) => ({ title: (cells ?? []).join(' | ') }),
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { caption: 'caption', rows: 'rows' },
    prepare: ({ caption, rows }) => ({
      title: caption || 'Tabela',
      subtitle: `${(rows ?? []).length} wierszy`,
    }),
  },
})
