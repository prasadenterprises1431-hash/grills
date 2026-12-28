import type { MetadataRoute } from 'next'
import { services, siteUrl } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...Object.keys(services).map((slug) => `/${slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }))
}
