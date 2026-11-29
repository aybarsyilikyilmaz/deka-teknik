import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Inter, Outfit } from 'next/font/google'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import { routing } from '@/i18n/routing'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import '../globals.css'

// This is the real root layout. It renders <html> and <body> so that the
// lang attribute comes from the route param instead of a request header.
// Reading a header here would opt every page out of static rendering.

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

type Props = {
  children: React.ReactNode
  params: { locale: string }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#070b14',
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' })
  const ogLocale = locale === 'de' ? 'de_DE' : locale === 'en' ? 'en_US' : 'tr_TR'
  const canonicalUrl =
    locale === 'tr' ? 'https://dekateknik.com' : `https://dekateknik.com/${locale}`

  return {
    metadataBase: new URL('https://dekateknik.com'),
    title: {
      template: '%s | DEKA Teknik',
      default: t('homeTitle'),
    },
    description: t('homeDescription'),
    keywords: t('homeKeywords'),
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
      siteName: 'DEKA Teknik',
      locale: ogLocale,
      alternateLocale: ['tr_TR', 'en_US', 'de_DE'].filter((l) => l !== ogLocale),
      url: canonicalUrl,
      title: t('homeTitle'),
      description: t('homeDescription'),
      images: [
        {
          url: '/images/og-image.png',
          width: 1200,
          height: 630,
          alt: t('homeTitle'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('homeTitle'),
      description: t('homeDescription'),
      images: ['/images/og-image.png'],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        tr: 'https://dekateknik.com',
        en: 'https://dekateknik.com/en',
        de: 'https://dekateknik.com/de',
        'x-default': 'https://dekateknik.com',
      },
    },
  }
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

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  if (!routing.locales.includes(locale as 'tr' | 'en' | 'de')) {
    notFound()
  }

  unstable_setRequestLocale(locale)
  const messages = await getMessages({ locale })

  return (
    <html lang={locale} className={`${inter.variable} ${outfit.variable}`}>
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
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="bg-white">{children}</main>
          <Footer />
        </NextIntlClientProvider>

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
