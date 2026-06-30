import type { Metadata, Viewport } from 'next'
import { Fraunces, Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { Cursor } from '@/components/ui/Cursor'
import { site, seoKeywords, salesContacts } from '@/lib/site'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['italic', 'normal'],
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — ${site.tagline}`,
    template: `%s | ${site.brand}`,
  },
  description:
    'Quality Biz Chem India Pvt. Ltd. is a Mumbai-based international exporter and supplier of agrochemicals — insecticides, fungicides, herbicides, fumigants and intermediates — sourced only from recognized manufacturers since 2010.',
  keywords: seoKeywords,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.brand,
    title: `${site.legalName} — ${site.tagline}`,
    description:
      'International agrochemical exporter & supplier from Mumbai, India. Insecticides, fungicides, herbicides, fumigants and intermediates from recognized manufacturers.',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: site.brand }],
  },
  twitter: {
    card: 'summary',
    title: `${site.legalName} — ${site.tagline}`,
    description: 'International agrochemical exporter & supplier from Mumbai, India.',
  },
  robots: { index: true, follow: true },
  icons: { icon: '/logo.png', apple: '/logo.png' },
  category: 'business',
}

export const viewport: Viewport = {
  themeColor: '#0A1A2F',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.legalName,
  alternateName: site.brand,
  url: site.url,
  logo: `${site.url}/logo.png`,
  slogan: site.tagline,
  foundingDate: String(site.established),
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: 'Mumbai',
    postalCode: '400101',
    addressCountry: 'IN',
  },
  contactPoint: salesContacts.map((c) => ({
    '@type': 'ContactPoint',
    name: c.name,
    telephone: c.phone,
    email: c.email,
    contactType: 'sales',
  })),
  knowsAbout: [
    'Agrochemical export',
    'Insecticides',
    'Fungicides',
    'Herbicides',
    'Fumigants',
    'Agrochemical intermediates',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${newsreader.variable} ${mono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        <Cursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  )
}
