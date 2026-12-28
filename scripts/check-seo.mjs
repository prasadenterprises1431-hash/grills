import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { services, siteUrl } from '../lib/seo.ts'

// Validate the actual prerendered output, not just the metadata configuration.
const routes = ['/', ...Object.keys(services).map((slug) => `/${slug}`)]
const titles = new Set()
for (const route of routes) {
  const html = readFileSync(`.next/server/app/${route === '/' ? 'index' : route.slice(1)}.html`, 'utf8')
  const canonical = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/g)]
  assert.equal(canonical.length, 1, `${route}: exactly one canonical required`)
  assert.equal(new URL(canonical[0][1]).href, new URL(`${siteUrl}${route}`).href, `${route}: incorrect canonical`)
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]
  assert.ok(title && !titles.has(title), `${route}: missing or duplicate title`)
  titles.add(title)
  assert.match(html, /<meta name="description" content="[^"]+"/)
  assert.match(html, /<meta property="og:url" content="https:\/\/www\.invisiblegrillsinvishakhapatnam\.com/)
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/)
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/)
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${route}: expected one main heading`)

  const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap((match) => JSON.parse(match[1])['@graph'])
  const business = graphs.find((item) => item['@type'] === 'HomeAndConstructionBusiness')
  assert.equal(business?.name, 'Prasad Enterprises')
  assert.equal(business?.telephone, '+917013378477')
  assert.equal(business?.openingHoursSpecification.dayOfWeek.length, 7)
  if (route !== '/') {
    assert.equal(graphs.find((item) => item['@type'] === 'Service')?.url, `${siteUrl}${route}`)
    assert.equal(graphs.find((item) => item['@type'] === 'BreadcrumbList')?.itemListElement[1].item, `${siteUrl}${route}`)
    assert.match(html, /aria-label="Breadcrumb"/)
  } else {
    for (const slug of Object.keys(services)) assert.ok(html.includes(`href="/${slug}"`), `Homepage must link to ${slug}`)
    assert.match(html, /srcSet="[^"]*\/_next\/image/)
    assert.match(html, /Open 24 hours/)
  }
}

for (const service of Object.values(services)) assert.ok(existsSync(`public${service.image}`), `Missing sharing image: ${service.image}`)
const sitemap = readFileSync('.next/server/app/sitemap.xml.body', 'utf8')
assert.equal([...sitemap.matchAll(/<loc>/g)].length, routes.length)
for (const route of routes) assert.ok(sitemap.includes(`<loc>${siteUrl}${route}</loc>`))
const robots = readFileSync('.next/server/app/robots.txt.body', 'utf8')
assert.ok(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
assert.ok(robots.includes('Allow: /'))
console.log(`SEO checks passed: ${routes.length} pages, canonical URLs, metadata, schemas, images, sitemap and robots.txt.`)
