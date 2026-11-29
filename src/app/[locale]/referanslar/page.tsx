import type { Metadata } from 'next'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import ReferencesSection from '@/components/sections/ReferencesSection'
import CTASection from '@/components/sections/CTASection'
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
      <section className="pt-14 pb-10 md:pt-[4.5rem] md:pb-12 bg-white">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center px-4">
            <h1 className="text-[1.9rem] md:text-[2.5rem] font-extrabold font-display uppercase tracking-[-0.03em] text-brand-600 leading-[1.15]">
              {t('metaTitle')}
            </h1>
            <div
              className="w-[60px] h-[4px] bg-industrial-950 rounded-[2px] mt-[1.1rem]"
              aria-hidden="true"
            />
            <p className="text-[#666666] max-w-[680px] mx-auto mt-4 text-base md:text-[1.05rem] leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      <ReferencesSection showAll hideHeader />
      <CTASection />
    </div>
  )
}
