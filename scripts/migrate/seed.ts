/**
 * Seeds site settings, partners (with logos from the old site), the Heritage Hub block and the
 * "Rocznik Krakowski" card. Uses createIfNotExists, so re-running never overwrites editor changes.
 *   tsx seed.ts [--dry-run]
 * Token: SANITY_WRITE_TOKEN in .env.local (delete the token after migration).
 */
import { config } from 'dotenv'
import { createClient } from '@sanity/client'
import { OLD_ORIGIN } from './config'

config({ path: ['../../.env.local', '.env.local'] })
const dryRun = process.argv.includes('--dry-run')
const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const token = process.env.SANITY_WRITE_TOKEN
if (!dryRun && (!projectId || !token)) {
  console.error('Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN in .env.local')
  process.exit(1)
}
const client = createClient({
  projectId: projectId ?? 'dry-run',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

const cache = new Map<string, string>()
async function logo(path: string, alt: string) {
  if (dryRun) return { _type: 'imageWithAlt', alt }
  let id = cache.get(path)
  if (!id) {
    const res = await fetch(new URL(path, OLD_ORIGIN))
    if (!res.ok) throw new Error(`${res.status} ${path}`)
    const asset = await client.assets.upload('image', Buffer.from(await res.arrayBuffer()), {
      filename: decodeURIComponent(path.split('/').pop()!),
    })
    id = asset._id
    cache.set(path, id)
  }
  return { _type: 'imageWithAlt', alt, asset: { _type: 'reference', _ref: id } }
}

type P = { id: string; name: string; url: string; img: string; tier: string; note?: string }
const PARTNERS: P[] = [
  { id: 'khk', name: 'Krakowski Holding Komunalny', url: 'https://khk.krakow.pl/pl/', img: '/images/logo-KHK_660x420.jpg', tier: 'wspierajacy' },
  { id: 'mpec', name: 'MPEC Kraków', url: 'https://www.mpec.krakow.pl/', img: '/images/mpec-logo.png', tier: 'wspierajacy' },
  { id: 'wodociagi', name: 'Wodociągi Miasta Krakowa', url: 'https://www.wodociagi.krakow.pl/', img: '/images/logotyp_WodociagiMiastaKrakowa_RGB.jpg', tier: 'wspierajacy' },
  { id: 're-bau', name: 'RE-Bau', url: 'https://www.re-bau.com/', img: '/images/logo/Logo-RE-Bau-od-2024.png', tier: 'wspierajacy' },
  { id: 'rybitwy', name: 'Fundacja Rybitwy', url: 'https://www.fundacjarybitwy.pl/', img: '/images/klaster_rybitwy_logo_v3a_CMYK.jpg', tier: 'wspierajacy' },
  {
    id: 'dawcom-w-darze',
    name: 'Dawcom w Darze',
    url: 'https://dawcomwdarze.pl/',
    img: '/images/DwD_logo_uczestnik.png',
    tier: 'dar',
    note: 'Dla Honorowych Dawców Krwi, którzy okażą ważną legitymację lub zaświadczenie o donacji, oferujemy 30% rabat przy sprzedaży wydawnictw własnych.',
  },
  { id: 'krakow', name: 'Gmina Miejska Kraków', url: 'http://www.krakow.pl/', img: '/images/logo/logo-krakowa.png', tier: 'partner' },
  { id: 'europa-nostra', name: 'Europa Nostra', url: 'https://www.europanostra.org/', img: '/images/logo/en-logo.png', tier: 'partner' },
  { id: 'european-heritage-hub', name: 'European Heritage Hub', url: 'https://www.europeanheritagehub.eu/', img: '/images/EuropeanHeritageHub-LOGO_colour_21.png', tier: 'partner' },
  { id: 'muzeum-krakowa', name: 'Muzeum Krakowa', url: 'https://muzeumkrakowa.pl/', img: '/images/logo-MK2048x1152.jpg', tier: 'partner' },
  { id: 'mnk', name: 'Muzeum Narodowe w Krakowie', url: 'http://www.mnk.pl/', img: '/images/Muzeum-Narodowe-w-Krakowie-New.png', tier: 'partner' },
  { id: 'ank', name: 'Archiwum Narodowe w Krakowie', url: 'http://www.ank.gov.pl', img: '/images/logo-AP-KRAKOW-PL-pion-RGB-kolor.png', tier: 'partner' },
]

async function main() {
  const tx = client.transaction()

  tx.createIfNotExists({
    _id: 'siteSettings',
    _type: 'siteSettings',
    name: 'Towarzystwo Miłośników Historii i Zabytków Krakowa',
    shortName: 'TMHiZK',
    address: 'ul. Św. Jana 12\n31-018 Kraków',
    email: 'biuro@tmhzk.krakow.pl',
    phone: '+48 12 421 27 83',
    nip: '676-10-02-961',
    bankAccount: 'PKO BP 46 1020 2892 0000 5602 0156 8211',
    officeHours:
      'Biuro Towarzystwa (I piętro):\nponiedziałek: 10.00–14.00 i 16.00–18.00\nwtorek: 10.00–14.00 i 16.00–18.00\nśroda: nieczynne\nczwartek: 10.00–18.00\npiątek: 10.00–14.00 i 16.00–18.00',
    social: [
      { _key: 'yt', _type: 'socialLink', label: 'YouTube', url: 'https://www.youtube.com/@tmhzk' },
      { _key: 'ig', _type: 'socialLink', label: 'Instagram', url: 'https://www.instagram.com/tmzihk/' },
    ],
    seo: {
      metaDescription:
        'Jedna z najstarszych, nieprzerwanie działających polskich organizacji pozarządowych. Od 1897 roku badamy, popularyzujemy i chronimy dziedzictwo Krakowa.',
    },
    heritageHub: {
      title: 'Europa Nostra Heritage Hub w Krakowie',
      text: 'Europa Nostra Heritage Hub for Central and Eastern Europe jest prowadzony przez Towarzystwo Miłośników Historii i Zabytków Krakowa',
      url: 'https://heritagehubkrakow.org/',
      logo: await logo('/images/EN-Krakow-Hub_Logo-general-red.png', 'Europa Nostra Heritage Hub w Krakowie'),
    },
  })

  let order = 1
  for (const p of PARTNERS) {
    tx.createIfNotExists({
      _id: `sponsor-${p.id}`,
      _type: 'sponsor',
      name: p.name,
      url: p.url,
      tier: p.tier,
      note: p.note,
      order: order++,
      isActive: true,
      logo: await logo(p.img, `Logo: ${p.name}`),
    })
    console.log(`partner ${p.tier} ${p.name}`)
  }

  tx.createIfNotExists({
    _id: 'publication-rocznik-krakowski',
    _type: 'publication',
    title: 'Rocznik Krakowski',
    slug: { _type: 'slug', current: 'rocznik-krakowski' },
    series: 'Rocznik Krakowski',
    order: 10,
    isFeatured: true,
    externalUrl: 'https://journals.akademicka.pl/rocznikkrakowski/issue/view/331',
  })

  if (dryRun) return console.log('[dry-run] nothing written')
  await tx.commit({ visibility: 'async' })
  console.log('Seeded.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
