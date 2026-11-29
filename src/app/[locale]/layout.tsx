import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

type Props = {
  children: React.ReactNode
  params: { locale: string }
}

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' })
  const ogLocale = locale === 'de' ? 'de_DE' : locale === 'en' ? 'en_US' : 'tr_TR'
  const canonicalUrl = locale === 'tr' ? 'https://dekateknik.com' : `https://dekateknik.com/${locale}`

  return {
    title: {
      template: '%s | DEKA Teknik',
      default: t('homeTitle'),
    },
    description: t('homeDescription'),
    keywords: t('homeKeywords'),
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

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  if (!routing.locales.includes(locale as 'tr' | 'en' | 'de')) {
    notFound()
  }

  unstable_setRequestLocale(locale)
  const messages = await getMessages({ locale })

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Header />
      <main className="bg-white">{children}</main>
      <Footer />
    </NextIntlClientProvider>
  )
}
