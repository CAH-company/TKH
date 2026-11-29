import { BookIcon } from '@sanity/icons/Book'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { CogIcon } from '@sanity/icons/Cog'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'
import { FolderIcon } from '@sanity/icons/Folder'
import { HomeIcon } from '@sanity/icons/Home'
import { ImagesIcon } from '@sanity/icons/Images'
import { MenuIcon } from '@sanity/icons/Menu'
import { PinIcon } from '@sanity/icons/Pin'
import { StarIcon } from '@sanity/icons/Star'
import { TagIcon } from '@sanity/icons/Tag'
import { UsersIcon } from '@sanity/icons/Users'
import type { ComponentType } from 'react'
import type { StructureBuilder, StructureResolver } from 'sanity/structure'

/**
 * Editor menu mirrors the public site, so people find things where they see them:
 *   Strona główna · Menu · Aktualności · O Towarzystwie · Działalność · Galeria · Wydawnictwo …
 * "Strony" are grouped by slug. Pages that fit no group appear under "Inne strony",
 * so nothing is ever hidden from editors.
 */
const ABOUT = [
  'o-towarzystwie',
  'historia',
  'statut',
  'wladze',
  'walne-zgromadzenie',
  'czlonkowie-honorowi',
  'nagrody',
  'komitety',
  'komitet-do-spraw-mlodziezy',
  'komitet-opieki-nad-kopcem-jozefa-pilsudskiego',
  'komitet-opieki-nad-zabytkami-kultury-zydowskiej',
  'siedziba',
  'logo',
  'czlonkostwo',
]
const ACTIVITIES = ['odczyty', 'sesje-naukowe', 'kursy-dla-mlodziezy', 'wystawa']
const PUBLISHING = [
  'wydawnictwo',
  'sprzedaz-wydawnictw',
  'rocznik-krakowski-redakcja',
  'rocznik-krakowski-recenzenci',
  'rocznik-krakowski-procedura-recenzowania',
  'rocznik-krakowski-zasady-przygotowania-tekstu',
]
const GROUPED = [...ABOUT, ...ACTIVITIES, ...PUBLISHING]

const pagesIn = (S: StructureBuilder, title: string, slugs: string[]) =>
  S.documentList()
    .title(title)
    .apiVersion('2025-01-01')
    .schemaType('page')
    .filter('_type == "page" && slug.current in $slugs')
    .params({ slugs })
    .defaultOrdering([{ field: 'title', direction: 'asc' }])

const singleton = (S: StructureBuilder, title: string, type: string, icon: ComponentType) =>
  S.listItem()
    .title(title)
    .id(type)
    .icon(icon)
    .child(S.document().schemaType(type).documentId(type).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Panel redakcyjny')
    .items([
      singleton(S, 'Strona główna', 'homePage', HomeIcon),
      S.listItem()
        .title('Aktualności')
        .icon(DocumentTextIcon)
        .child(
          S.documentTypeList('post')
            .title('Aktualności')
            .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
        ),
      S.listItem()
        .title('O Towarzystwie (Historia, Statut, Wydział…)')
        .icon(FolderIcon)
        .child(pagesIn(S, 'O Towarzystwie', ABOUT)),
      S.listItem()
        .title('Działalność (Odczyty, Sesje, Kursy)')
        .icon(CalendarIcon)
        .child(
          S.list()
            .title('Działalność')
            .items([
              S.listItem()
                .title('Odczyty wtorkowe i inne strony')
                .icon(CalendarIcon)
                .child(pagesIn(S, 'Odczyty, sesje, kursy', ACTIVITIES)),
              S.listItem()
                .title('Konkursy')
                .icon(StarIcon)
                .child(
                  S.documentTypeList('contest')
                    .title('Konkursy')
                    .defaultOrdering([{ field: 'date', direction: 'desc' }]),
                ),
            ]),
        ),
      S.listItem()
        .title('Galeria (albumy ze zdjęciami)')
        .icon(ImagesIcon)
        .child(
          S.documentTypeList('galleryAlbum')
            .title('Albumy')
            .defaultOrdering([{ field: 'date', direction: 'desc' }]),
        ),
      S.listItem()
        .title('Wydawnictwo')
        .icon(BookIcon)
        .child(
          S.list()
            .title('Wydawnictwo')
            .items([
              S.listItem()
                .title('Publikacje i serie')
                .icon(BookIcon)
                .child(
                  S.documentTypeList('publication')
                    .title('Publikacje')
                    .defaultOrdering([{ field: 'order', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Strony: sprzedaż, Rocznik Krakowski…')
                .icon(DocumentTextIcon)
                .child(pagesIn(S, 'Strony wydawnictwa', PUBLISHING)),
            ]),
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
        .title('Ustawienia')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Ustawienia')
            .items([
              singleton(S, 'Dane Towarzystwa (adres, kontakt, stopka, media)', 'siteSettings', CogIcon),
              singleton(S, 'Menu główne', 'navigation', MenuIcon),
              S.listItem()
                .title('Inne strony')
                .icon(DocumentTextIcon)
                .child(
                  S.documentList()
                    .title('Inne strony')
                    .apiVersion('2025-01-01')
                    .schemaType('page')
                    .filter('_type == "page" && !(slug.current in $slugs)')
                    .params({ slugs: GROUPED }),
                ),
              S.documentTypeListItem('page').title('Wszystkie strony (alfabetycznie)'),
              S.documentTypeListItem('category').title('Kategorie aktualności'),
            ]),
        ),
    ])
