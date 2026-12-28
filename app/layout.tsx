import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import { BusinessStructuredData } from '@/components/structured-data'
import { pageMetadata, siteUrl } from '@/lib/seo'
import './globals.css'

export const metadata: Metadata = {
  ...pageMetadata(
    'Invisible Grills & Safety Nets in Vizag | Prasad Enterprises',
    'Invisible grills, safety nets, iron grills and cloth hangers across Visakhapatnam. Prasad Enterprises, Sagarnagar. Open 24 hours. Call for a free quote.',
    '/',
    '/images/home/hero-invisible-grill.jpg',
  ),
  metadataBase: new URL(siteUrl),
  applicationName: 'Vizag Invisible Grills',
  category: 'Home improvement',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f6f2',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="bg-background">
      <body className="antialiased">
        <BusinessStructuredData />
        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}

        {/* Google Ads Tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18451411286"
          strategy="afterInteractive"
        />

        <Script id="google-ads-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18451411286');
          `}
        </Script>
      </body>
    </html>
  )
}
