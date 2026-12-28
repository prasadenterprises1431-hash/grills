import type { Metadata } from 'next'

export const siteUrl = 'https://www.invisiblegrillsinvishakhapatnam.com'
export const mapsUrl = 'https://www.google.com/maps/place/Vizag+Invisible+Grills/@17.7666439,83.3580297,17z/data=!3m1!4b1!4m6!3m5!1s0x3a395b06ee7d73a9:0xb9c4fc2ddfd36de2!8m2!3d17.7666439!4d83.3580297!16s%2Fg%2F11zcx316qk'

export const services = {
  'invisible-grills': {
    name: 'Invisible Grills',
    description: 'Invisible grills for balconies, windows and staircases in Visakhapatnam. Explore 2 mm, 2.5 mm and 3 mm systems from Prasad Enterprises, Sagarnagar.',
    image: '/images/home/hero-invisible-grill.jpg',
  },
  'Iron-grills': {
    name: 'Iron Grills',
    description: 'Custom iron grills for balconies, windows and entrances across Visakhapatnam. Explore designs and request a free quote from Prasad Enterprises, Sagarnagar.',
    image: '/images/IronGrills.png',
  },
  'crystal-doors': {
    name: 'Crystal Doors',
    description: 'Crystal door installations for homes in Visakhapatnam. Discuss your opening, layout and finish with Prasad Enterprises in Sagarnagar. Request a free quote.',
    image: '/images/crystal-doors-installation.png',
  },
  'cricket-nets': {
    name: 'Cricket & Safety Nets',
    description: 'Cricket nets, balcony safety nets and pigeon nets in Visakhapatnam. Explore net types and materials with Prasad Enterprises, Sagarnagar. Get a free quote.',
    image: '/images/home/hero-cricket.jpg',
  },
  'cloth-hangers': {
    name: 'Cloth Hangers',
    description: 'Wall-mounted and ceiling-mounted cloth hangers in Visakhapatnam. Explore drying systems and sizes from Prasad Enterprises, Sagarnagar. Request a free quote.',
    image: '/images/home/hero-cloth-hanger.jpg',
  },
  shields: {
    name: 'Rain Protection Shields',
    description: 'Rain protection shields for balconies, parking areas and outdoor spaces in Visakhapatnam. Plan a custom installation with Prasad Enterprises, Sagarnagar.',
    image: '/images/Sheid.png',
  },
  'shoe-racks': {
    name: 'Shoe Racks',
    description: 'Shoe rack solutions for entryways, compact corners and family storage in Visakhapatnam. Discuss your space with Prasad Enterprises, Sagarnagar.',
    image: '/images/Shoeracks.png',
  },
} as const

export type ServiceSlug = keyof typeof services

export function pageMetadata(title: string, description: string, path: string, image: string): Metadata {
  const url = `${siteUrl}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Prasad Enterprises | Vizag Invisible Grills',
      title,
      description,
      url,
      images: [{ url: `${siteUrl}${image}`, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}${image}`],
    },
  }
}

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = services[slug]
  return pageMetadata(
    `${service.name} in Visakhapatnam | Prasad Enterprises`,
    service.description,
    `/${slug}`,
    service.image,
  )
}
