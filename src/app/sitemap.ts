import { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/data/blogData'

interface LocalizedRoute {
  tr: string
  en: string
  de: string
  priority: number
  changeFrequency: 'weekly' | 'monthly'
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dekateknik.com'
  const locales = ['tr', 'en', 'de'] as const
  const now = new Date()

  const routes: LocalizedRoute[] = [
    { tr: '', en: '/en', de: '/de', priority: 1.0, changeFrequency: 'weekly' },
    { tr: '/hakkimizda', en: '/en/about', de: '/de/ueber-uns', priority: 0.8, changeFrequency: 'monthly' },
    { tr: '/sistemler', en: '/en/systems', de: '/de/systeme', priority: 0.9, changeFrequency: 'weekly' },
    { tr: '/hizmetler', en: '/en/services', de: '/de/leistungen', priority: 0.9, changeFrequency: 'weekly' },
    { tr: '/referanslar', en: '/en/references', de: '/de/referenzen', priority: 0.8, changeFrequency: 'monthly' },
    { tr: '/projeler', en: '/en/projects', de: '/de/projekte', priority: 0.8, changeFrequency: 'monthly' },
    { tr: '/blog', en: '/en/blog', de: '/de/blog', priority: 0.8, changeFrequency: 'weekly' },
    ...BLOG_POSTS.map((post) => ({
      tr: `/blog/${post.slug}`,
      en: `/en/blog/${post.slug}`,
      de: `/de/blog/${post.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    })),
    { tr: '/iletisim', en: '/en/contact', de: '/de/kontakt', priority: 0.7, changeFrequency: 'monthly' },
  ]

  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}${route[locale]}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            tr: `${baseUrl}${route.tr}`,
            en: `${baseUrl}${route.en}`,
            de: `${baseUrl}${route.de}`,
            'x-default': `${baseUrl}${route.tr}`,
          },
        },
      })
    }
  }

  return entries
}
