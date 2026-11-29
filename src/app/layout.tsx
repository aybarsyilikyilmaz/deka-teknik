import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'
import { getLocale } from 'next-intl/server'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const outfit = Outfit({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#070b14',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://dekateknik.com'),
  title: {
    template: '%s | DEKA Teknik',
    default: 'DEKA Teknik | TOTAL WALTHER Türkiye Distribütörü — Endüstriyel Yangın Sistemleri',
  },
  description:
    'Deka Teknik Mekanik ve Elektronik Sistemleri; Tyco/Fire&Security – TOTAL WALTHER (Almanya) Türkiye Distribütörü. CO2, KOTIKA, Micro Drop su sisi, INERGEN, sprinkler, köpük ve yangın alarm sistemleri.',
  keywords: [
    'DEKA Teknik',
    'TOTAL WALTHER',
    'endüstriyel yangın söndürme sistemleri',
    'industrial fire suppression systems',
    'industrielle Brandschutztechnik',
    'CO2 gazlı söndürme',
    'KOTIKA CO2',
    'Micro Drop su sisi',
    'INERGEN',
    'sprinkler sistemleri',
  ],
  authors: [{ name: 'DEKA Teknik' }],
  creator: 'DEKA Teknik',
  publisher: 'DEKA Teknik',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    alternateLocale: ['en_US', 'de_DE'],
    url: 'https://dekateknik.com',
    siteName: 'DEKA Teknik',
    title: 'DEKA Teknik | TOTAL WALTHER Türkiye Distribütörü',
    description:
      'CO2, KOTIKA, Micro Drop su sisi, INERGEN, sprinkler, köpük ve yangın algılama sistemlerinde 25+ yıl mühendislik ve periyodik bakım.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DEKA Teknik — Endüstriyel Yangın Sistemleri',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DEKA Teknik | TOTAL WALTHER Türkiye Distribütörü',
    description:
      'Endüstriyel yangın söndürme ve algılama sistemleri mühendisliği.',
    images: ['/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://dekateknik.com',
    languages: {
      tr: 'https://dekateknik.com',
      en: 'https://dekateknik.com/en',
      de: 'https://dekateknik.com/de',
    },
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://dekateknik.com/#organization',
  name: 'Deka Teknik Mekanik ve Elektronik Sistemleri Taahhüt Tic. ve San. Ltd. Şti.',
  alternateName: 'DEKA Teknik',
  url: 'https://dekateknik.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://dekateknik.com/images/logo-web.png',
    width: 500,
    height: 259,
  },
  description:
    'Tyco/Fire&Security – TOTAL WALTHER (Almanya) Türkiye Distribütörü. Endüstriyel yangın söndürme ve algılama sistemleri mühendisliği.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cumhuriyet Mah. Gümüş Sk. 5/24',
    addressLocality: 'Çayırova',
    addressRegion: 'Kocaeli',
    addressCountry: 'TR',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+90-533-658-24-01',
      contactType: 'sales',
      availableLanguage: ['Turkish', 'English', 'German'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+90-532-572-12-61',
      contactType: 'technical support',
      availableLanguage: ['Turkish', 'English', 'German'],
    },
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://dekateknik.com/#website',
  url: 'https://dekateknik.com',
  name: 'DEKA Teknik',
  inLanguage: ['tr', 'en', 'de'],
  publisher: { '@id': 'https://dekateknik.com/#organization' },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let htmlLang = 'tr'
  try {
    const loc = await getLocale()
    if (loc === 'en' || loc === 'de' || loc === 'tr') {
      htmlLang = loc
    }
  } catch {
    htmlLang = 'tr'
  }

  return (
    <html lang={htmlLang} className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-industrial-950 text-gray-900">
        {children}

        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
