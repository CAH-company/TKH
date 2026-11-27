import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Treści')
    .items([
      S.documentTypeListItem('post').title('Aktualności'),
      S.documentTypeListItem('category').title('Kategorie aktualności'),
      S.divider(),
      S.documentTypeListItem('sponsor').title('Sponsorzy i partnerzy'),
      S.documentTypeListItem('publication').title('Publikacje'),
      S.documentTypeListItem('place').title('Miejsca na mapie'),
      S.documentTypeListItem('placeCategory').title('Kategorie miejsc'),
      S.documentTypeListItem('event').title('Wydarzenia'),
      S.documentTypeListItem('page').title('Strony'),
      S.divider(),
      S.listItem()
        .title('Ustawienia strony')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Ustawienia strony'),
        ),
    ])
