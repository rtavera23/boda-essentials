export type EssentialTone = 'light' | 'green' | 'terracotta'

export type EssentialLayout = 'vertical' | 'horizontal' | 'editorial'

export interface EssentialItem {
  id: string
  title: string
  titleLines: string[]
  body: string
  extraBody?: string
  tag?: string
  checkLabel: string
  tone: EssentialTone
  layout: EssentialLayout
  illustration: 'fan' | 'allergens' | 'shoes' | 'phone' | 'clock' | 'celebration'
  cta?: {
    label: string
    href: string
  }
}

export const SITE = {
  title: 'Essentials · Boda Dolo & Radha',
  description:
    'Pequeños recordatorios para disfrutar al máximo de la boda de Dolo & Radha.',
  url: 'https://essentials.bodadoloyradha.com',
  shareText: 'Essentials para el gran día de Dolo & Radha',
  couple: 'Dolo & Radha',
  monogram: 'R&D',
  dateShort: '25 · 07 · 2026',
  dateLong: '25 de julio de 2026',
  city: 'Valencia',
  links: {
    main: 'https://bodadoloyradha.com',
    allergens: 'https://alergenos.bodadoloyradha.com',
    moments: 'https://moments.bodadoloyradha.com',
  },
} as const

export const CHECKLIST_STORAGE_KEY = 'boda-essentials-checklist-v1'

export const essentials: EssentialItem[] = [
  {
    id: 'fan',
    title: 'Tu abanico, tu mejor aliado',
    titleLines: ['Tu abanico,', 'tu mejor aliado'],
    body: 'Aunque la celebración religiosa cuenta con aire acondicionado, un abanico siempre viene bien para estar más a gusto durante la ceremonia.',
    tag: 'Para la celebración y el resto del día',
    checkLabel: 'Lo tengo',
    tone: 'light',
    layout: 'horizontal',
    illustration: 'fan',
  },
  {
    id: 'allergens',
    title: 'Alergias e intolerancias',
    titleLines: ['Alergias e', 'intolerancias'],
    body: 'Si nos has indicado alguna alergia o intolerancia, al llegar a la masía y durante el cóctel identifícate con el personal para que puedan indicarte qué puedes comer.',
    extraBody:
      'En la masía también encontrarás un código QR desde el que podrás consultar los ingredientes y alérgenos de cada plato.',
    checkLabel: 'Entendido',
    tone: 'green',
    layout: 'editorial',
    illustration: 'allergens',
  },
  {
    id: 'shoes',
    title: 'Zapatos cómodos para darlo todo',
    titleLines: ['Zapatos cómodos', 'para darlo todo'],
    body: 'No olvides traer unos zapatos cómodos para la fiesta. Esperamos pasarlo muy bien, llenar la pista y bailar hasta el final.',
    checkLabel: 'Preparados',
    tone: 'terracotta',
    layout: 'vertical',
    illustration: 'shoes',
  },
  {
    id: 'phone',
    title: 'El móvil, bien cargado',
    titleLines: ['El móvil,', 'bien cargado'],
    body: 'Te servirá para consultar los códigos QR y para compartir con nosotros todas las fotos y vídeos que hagas durante la celebración.',
    checkLabel: 'Cargado',
    tone: 'light',
    layout: 'horizontal',
    illustration: 'phone',
  },
  {
    id: 'time',
    title: 'Llega con un poco de margen',
    titleLines: ['Llega con un poco', 'de margen'],
    body: 'Así podrás entrar tranquilamente, encontrar tu sitio y disfrutar con nosotros desde el primer momento.',
    checkLabel: 'Anotado',
    tone: 'light',
    layout: 'vertical',
    illustration: 'clock',
  },
  {
    id: 'celebrate',
    title: 'Muchas ganas de celebrar',
    titleLines: ['Muchas ganas', 'de celebrar'],
    body: 'Ven con ganas de reír, bailar y acompañarnos en un día muy especial. Nosotros nos ocupamos del resto.',
    checkLabel: '¡Siempre!',
    tone: 'green',
    layout: 'editorial',
    illustration: 'celebration',
  },
]

export const journeySteps = ['Celebración religiosa', 'Cóctel', 'Cena', 'Fiesta'] as const

export const busService = {
  title: 'Autobús del día',
  lead: 'Hemos organizado un autobús para facilitar la ida a la masía y la vuelta a Valencia.',
  outbound: {
    label: 'Ida',
    time: '19:15 – 19:30 h (aprox.)',
    from: {
      label: 'Punto de recogida cerca de la celebración religiosa',
      mapsUrl: 'https://maps.app.goo.gl/sbDm6FR7vgK5yUxJ8',
    },
    to: {
      label: 'Masía San Antonio de Poyo',
      mapsUrl: 'https://maps.app.goo.gl/8fdkMbNC4TLLgVVBA',
    },
    note: 'Salida tras la celebración religiosa, dirección a la masía.',
  },
  returns: [
    {
      label: 'Primera vuelta',
      time: '02:00 h (aprox.)',
      stops: ['Zona de Mestalla', 'Gran Vía con calle Ruzafa'],
    },
    {
      label: 'Segunda vuelta',
      time: '04:00 h (aprox.)',
      stops: ['Zona de Mestalla', 'Gran Vía con calle Ruzafa'],
    },
  ],
  venues: {
    ceremony: {
      label: 'Iglesia Epifanía del Señor · C/ de Montitxelvo, 16-18, 46006 València',
      mapsUrl: 'https://maps.app.goo.gl/SBsrPZjB1M2YzKkg9',
    },
    reception: {
      label: 'Masía San Antonio de Poyo · Polígono Industrial La Reva, Sector 13, 46190 Valencia',
      mapsUrl: 'https://maps.app.goo.gl/8fdkMbNC4TLLgVVBA',
    },
  },
} as const

export const adoption = {
  title: 'Buscan familia',
  eyebrow: 'Una ayuda con mucho cariño',
  lead: 'Antes de empezar nuestra nueva etapa, queremos encontrar un hogar lleno de amor para nuestros dos gatitos.',
  ready: 'Ya están listos para encontrar su hogar definitivo.',
  location: 'Valencia, España',
  includes: 'Incluyen rascador y juguetes',
  contact: 'Si te interesan, escríbenos por mensaje privado y te contamos más.',
  traits: [
    { label: 'Todas sus vacunas', id: 'vaccines' },
    { label: 'Esterilizados', id: 'sterilized' },
    { label: 'Con chip', id: 'chip' },
    { label: 'Con pasaporte', id: 'passport' },
  ],
  cats: [
    {
      id: 'goliath',
      name: 'Goliath',
      description:
        'Macho naranja y blanco. Tímido al principio, pero muy cariñoso cuando coge confianza.',
    },
    {
      id: 'stitch',
      name: 'Stitch',
      description:
        'Hembra atigrada con pecho y patitas blancas. Curiosa, juguetona y muy fotogénica.',
    },
  ],
  gallery: [
    {
      src: '/cats/goliath-stitch-duo.jpg',
      alt: 'Goliath (macho naranja) y Stitch (hembra atigrada) tumbados juntos en el suelo',
    },
    {
      src: '/cats/goliath-portrait.jpg',
      alt: 'Goliath, macho naranja y blanco, dentro del árbol para gatos',
    },
    {
      src: '/cats/stitch-portrait.jpg',
      alt: 'Stitch, hembra atigrada con blanco, sentada mirando a cámara',
    },
    {
      src: '/cats/together-tree.jpg',
      alt: 'Stitch y Goliath en el árbol para gatos junto a la ventana',
    },
    {
      src: '/cats/goliath-playful.jpg',
      alt: 'Goliath tumbado de panza arriba en la cama',
    },
  ],
} as const

