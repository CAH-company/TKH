import type { StructureResolver } from 'sanity/structure'

/**
 * Editor menu mirrors the public site:
 *   Aktualności · Sponsorzy · Publikacje · Mapa (miejsca + etykiety)
 * Rarely used things live under "Pozostałe".
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Panel redakcyjny')
    .items([
      S.listItem()
        .title('Aktualności')
        .icon(() => '📰')
        .child(
          S.documentTypeList('post')
            .title('Aktualności')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Sponsorzy i partnerzy')
        .icon(() => '🤝')
        .child(
          S.documentTypeList('sponsor')
            .title('Sponsorzy i partnerzy')
            .defaultOrdering([
              { field: 'tier', direction: 'asc' },
              { field: 'order', direction: 'asc' },
            ]),
        ),
      S.listItem()
        .title('Publikacje')
        .icon(() => '📚')
        .child(
          S.documentTypeList('publication')
            .title('Publikacje')
            .defaultOrdering([{ field: 'year', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Mapa')
        .icon(() => '📍')
        .child(
          S.list()
            .title('Mapa')
            .items([
              S.listItem()
                .title('Znaczniki na mapie')
                .icon(() => '📍')
                .child(
                  S.documentTypeList('place')
                    .title('Znaczniki na mapie')
                    .defaultOrdering([{ field: 'name', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Etykiety znaczników')
                .icon(() => '🏷️')
                .child(
                  S.documentTypeList('placeCategory')
                    .title('Etykiety znaczników')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }]),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Pozostałe')
        .child(
          S.list()
            .title('Pozostałe')
            .items([
              S.documentTypeListItem('page').title('Strony (O Towarzystwie, Członkostwo…)'),
              S.documentTypeListItem('category').title('Kategorie aktualności'),
              S.listItem()
                .title('Ustawienia strony (adres, kontakt, stopka)')
                .id('siteSettings')
                .child(
                  S.document()
                    .schemaType('siteSettings')
                    .documentId('siteSettings')
                    .title('Ustawienia strony'),
                ),
            ]),
        ),
    ])
