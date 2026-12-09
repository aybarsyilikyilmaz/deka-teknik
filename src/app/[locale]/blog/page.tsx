import type { Metadata } from 'next'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import BlogSection from '@/components/sections/BlogSection'
import CTASection from '@/components/sections/CTASection'
import PageHeader from '@/components/ui/PageHeader'
import { normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'blogSection' })
  return buildPageMetadata({
    locale,
    route: 'blog',
    title: t('metaTitle'),
    description: t('metaDesc'),
  })
}

export default async function BlogPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const loc = normalizeLocale(locale)
  const t = await getTranslations({ locale, namespace: 'blogSection' })
  const breadcrumbSchema = buildBreadcrumbSchema(loc, [
    { name: t('breadcrumb'), path: ROUTE_PATHS.blog[loc] },
  ])

  return (
    <div className="bg-white pt-[75px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow={t('pageEyebrow')}
        title={t('pageTitlePrefix')}
        titleHighlight={t('pageTitleHighlight')}
        subtitle={t('pageSubtitle')}
      />

      <BlogSection hideHeader />
      <CTASection />
    </div>
  )
}
