import { defineArrayMember, defineField, defineType } from 'sanity'

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Treść',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Akapit', value: 'normal' },
        { title: 'Nagłówek 2', value: 'h2' },
        { title: 'Nagłówek 3', value: 'h3' },
        { title: 'Nagłówek 4', value: 'h4' },
        { title: 'Cytat', value: 'blockquote' },
      ],
      lists: [
        { title: 'Punktowana', value: 'bullet' },
        { title: 'Numerowana', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Pogrubienie', value: 'strong' },
          { title: 'Kursywa', value: 'em' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'Adres URL',
                type: 'url',
                validation: (r) =>
                  r
                    .uri({ scheme: ['http', 'https', 'mailto', 'tel'], allowRelative: true })
                    .required(),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: 'imageWithAlt' }),
    defineArrayMember({ type: 'simpleTable' }),
    defineArrayMember({
      name: 'fileAttachment',
      title: 'Plik (PDF)',
      type: 'file',
      options: { accept: '.pdf,application/pdf' },
      fields: [
        defineField({
          name: 'title',
          title: 'Nazwa pliku do wyświetlenia',
          type: 'string',
          validation: (r) => r.required(),
        }),
      ],
    }),
  ],
})
