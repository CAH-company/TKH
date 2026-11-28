import {
  BookIcon,
  CalendarIcon,
  DocumentTextIcon,
  ImagesIcon,
  PinIcon,
  StarIcon,
  TagIcon,
  UsersIcon,
} from '@sanity/icons'
import type { StructureResolver } from 'sanity/structure'

/**
 * Editor menu mirrors the public site:
 *   Aktualności · Odczyty wtorkowe · Konkursy · Galeria · Partnerzy · Wydawnictwo · Mapa
 * Rarely used things live under "Pozostałe".
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Panel redakcyjny')
    .items([
      S.listItem()
        .title('Aktualności')
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList('post')
            .title('Aktualności')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Odczyty wtorkowe (grafika z harmonogramem)')
        .icon(CalendarIcon)
        .child(
          S.documentList()
            .title('Odczyty wtorkowe')
            .filter('_type == "page" && slug.current == "odczyty"')
            .apiVersion('2025-01-01'),
        ),
      S.listItem()
        .title('Konkursy')
        .icon(StarIcon)
        .child(
          S.documentTypeList('contest')
            .title('Konkursy')
            .defaultOrdering([{ field: 'date', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Galeria')
        .icon(ImagesIcon)
        .child(
          S.documentTypeList('galleryImage')
            .title('Galeria')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Partnerzy')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('sponsor')
            .title('Partnerzy')
            .defaultOrdering([
              { field: 'tier', direction: 'asc' },
              { field: 'order', direction: 'asc' },
            ]),
        ),
      S.listItem()
        .title('Wydawnictwo')
        .icon(BookIcon)
        .child(
          S.documentTypeList('publication')
            .title('Wydawnictwo')
            .defaultOrdering([{ field: 'order', direction: 'asc' }]),
        ),
      S.listItem()
        .title('Mapa')
        .icon(PinIcon)
        .child(
          S.list()
            .title('Mapa')
            .items([
              S.listItem()
                .title('Znaczniki na mapie')
                .icon(PinIcon)
                .child(
                  S.documentTypeList('place')
                    .title('Znaczniki na mapie')
                    .defaultOrdering([{ field: 'name', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Etykiety znaczników')
                .icon(TagIcon)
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
