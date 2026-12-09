import type { Metadata } from 'next'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import ReferencesSection from '@/components/sections/ReferencesSection'
import CTASection from '@/components/sections/CTASection'
import PageHeader from '@/components/ui/PageHeader'
import { normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'referencesSection' })
  return buildPageMetadata({
    locale,
    route: 'references',
    title: t('metaTitle'),
    description: t('metaDesc'),
  })
}

export default async function ReferencesPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const loc = normalizeLocale(locale)
  const t = await getTranslations({ locale, namespace: 'referencesSection' })
  const breadcrumbSchema = buildBreadcrumbSchema(loc, [
    { name: t('breadcrumb'), path: ROUTE_PATHS.references[loc] },
  ])

  return (
    <div className="bg-white pt-[75px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('pageTitle')}
        subtitle={t('subtitle')}
      />

      <ReferencesSection showAll hideHeader />
      <CTASection />
    </div>
  )
}
