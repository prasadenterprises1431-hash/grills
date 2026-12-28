import { mapsUrl, services, siteUrl, type ServiceSlug } from '@/lib/seo'
import Link from 'next/link'

export function ServiceBreadcrumb({ slug }: { slug: ServiceSlug }) {
  return (
    <nav aria-label="Breadcrumb" className="service-breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{services[slug].name}</span>
    </nav>
  )
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function BusinessStructuredData() {
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HomeAndConstructionBusiness',
        '@id': `${siteUrl}/#business`,
        name: 'Prasad Enterprises',
        alternateName: 'Vizag Invisible Grills',
        url: `${siteUrl}/`,
        description: 'Invisible grills, iron grills, safety nets, crystal doors, cloth hangers, rain protection shields and shoe racks across Visakhapatnam.',
        telephone: '+917013378477',
        email: 'prasadenterprises1431@gmail.com',
        logo: `${siteUrl}/images/prasad-enterprises-logo.png`,
        image: `${siteUrl}/images/home/hero-invisible-grill.jpg`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sagarnagar',
          addressLocality: 'Visakhapatnam',
          addressRegion: 'Andhra Pradesh',
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 17.7666439, longitude: 83.3580297 },
        hasMap: mapsUrl,
        areaServed: { '@type': 'City', name: 'Visakhapatnam' },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        sameAs: [
          'https://www.instagram.com/prasadorrupula/',
          'https://www.facebook.com/profile.php?id=61594490063217',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'Vizag Invisible Grills',
        alternateName: 'Prasad Enterprises',
        inLanguage: 'en-IN',
        publisher: { '@id': `${siteUrl}/#business` },
      },
    ],
  }} />
}

export function ServiceStructuredData({ slug }: { slug: ServiceSlug }) {
  const service = services[slug]
  const url = `${siteUrl}/${slug}`
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url,
        image: `${siteUrl}${service.image}`,
        provider: { '@id': `${siteUrl}/#business` },
        areaServed: { '@type': 'City', name: 'Visakhapatnam' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: service.name, item: url },
        ],
      },
    ],
  }} />
}
