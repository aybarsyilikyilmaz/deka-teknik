import { defineRouting } from 'next-intl/routing'
import { createNavigation } from 'next-intl/navigation'

export const routing = defineRouting({
  locales: ['tr', 'en', 'de'],
  defaultLocale: 'tr',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/hakkimizda': {
      tr: '/hakkimizda',
      en: '/about',
      de: '/ueber-uns',
    },
    '/sistemler': {
      tr: '/sistemler',
      en: '/systems',
      de: '/systeme',
    },
    '/hizmetler': {
      tr: '/hizmetler',
      en: '/services',
      de: '/leistungen',
    },
    '/referanslar': {
      tr: '/referanslar',
      en: '/references',
      de: '/referenzen',
    },
    '/projeler': {
      tr: '/projeler',
      en: '/projects',
      de: '/projekte',
    },
    '/blog': {
      tr: '/blog',
      en: '/blog',
      de: '/blog',
    },
    '/blog/[slug]': {
      tr: '/blog/[slug]',
      en: '/blog/[slug]',
      de: '/blog/[slug]',
    },
    '/iletisim': {
      tr: '/iletisim',
      en: '/contact',
      de: '/kontakt',
    },
  },
})

export type Pathnames = keyof typeof routing.pathnames
export type Locale = (typeof routing.locales)[number]

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing)
