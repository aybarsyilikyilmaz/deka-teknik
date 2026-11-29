import type { Metadata } from 'next'
import { AppLocale, normalizeLocale } from '@/data/dekaData'

const BASE_URL = 'https://dekateknik.com'

export const ROUTE_PATHS = {
  home: { tr: '', en: '/en', de: '/de' },
  about: { tr: '/hakkimizda', en: '/en/about', de: '/de/ueber-uns' },
  systems: { tr: '/sistemler', en: '/en/systems', de: '/de/systeme' },
  services: { tr: '/hizmetler', en: '/en/services', de: '/de/leistungen' },
  references: { tr: '/referanslar', en: '/en/references', de: '/de/referenzen' },
  projects: { tr: '/projeler', en: '/en/projects', de: '/de/projekte' },
  blog: { tr: '/blog', en: '/en/blog', de: '/de/blog' },
  contact: { tr: '/iletisim', en: '/en/contact', de: '/de/kontakt' },
} as const

export type RouteKey = keyof typeof ROUTE_PATHS

const HOME_LABELS: Record<AppLocale, string> = {
  tr: 'Ana Sayfa',
  en: 'Home',
  de: 'Startseite',
}

export function buildPageMetadata({
  locale,
  route,
  title,
  description,
  image = '/images/og-image.png',
}: {
  locale: string
  route: RouteKey | { tr: string; en: string; de: string }
  title: string
  description: string
  image?: string
}): Metadata {
  const loc = normalizeLocale(locale)
  const paths = typeof route === 'string' ? ROUTE_PATHS[route] : route
  const canonicalUrl = `${BASE_URL}${paths[loc]}`
  const ogLocale = loc === 'de' ? 'de_DE' : loc === 'en' ? 'en_US' : 'tr_TR'

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      siteName: 'DEKA Teknik',
      locale: ogLocale,
      alternateLocale: ['tr_TR', 'en_US', 'de_DE'].filter((l) => l !== ogLocale),
      url: canonicalUrl,
      title: `${title} | DEKA Teknik`,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | DEKA Teknik`,
      description,
      images: [image],
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        tr: `${BASE_URL}${paths.tr}`,
        en: `${BASE_URL}${paths.en}`,
        de: `${BASE_URL}${paths.de}`,
        'x-default': `${BASE_URL}${paths.tr}`,
      },
    },
  }
}

export function buildBreadcrumbSchema(
  locale: string,
  items: { name: string; path: string }[]
) {
  const loc = normalizeLocale(locale)
  const homePath = ROUTE_PATHS.home[loc]
  const allItems = [{ name: HOME_LABELS[loc], path: homePath }, ...items]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  }
}
