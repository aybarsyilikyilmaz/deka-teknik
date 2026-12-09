import type { Metadata } from 'next'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import ProjectsGallerySection from '@/components/sections/ProjectsGallerySection'
import FieldVideosSection, { type FieldVideoCardItem } from '@/components/sections/FieldVideosSection'
import CTASection from '@/components/sections/CTASection'
import PageHeader from '@/components/ui/PageHeader'
import { normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'projectsSection' })
  return buildPageMetadata({
    locale,
    route: 'projects',
    title: t('metaTitle'),
    description: t('metaDesc'),
  })
}

export default async function ProjectsPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const loc = normalizeLocale(locale)
  const t = await getTranslations({ locale, namespace: 'projectsSection' })
  const tv = await getTranslations({ locale, namespace: 'fieldVideos' })
  const breadcrumbSchema = buildBreadcrumbSchema(loc, [
    { name: t('pageTitle'), path: ROUTE_PATHS.projects[loc] },
  ])

  const fieldVideos: FieldVideoCardItem[] = [
    {
      id: 'aluminum-rolling-mill',
      category: tv('v0Category'),
      duration: '0:39',
      title: tv('v0Title'),
      description: tv('v0Desc'),
      src: '/videos/sondurme-test.mp4',
      poster: '/images/sondurme-poster.webp',
    },
    {
      id: 'press-discharge',
      category: tv('v1Category'),
      duration: '0:30',
      title: tv('v1Title'),
      description: tv('v1Desc'),
      src: '/videos/field-press-discharge.mp4',
      poster: '/images/videos/field-press-discharge.webp',
    },
    {
      id: 'kotika-tank',
      category: tv('v2Category'),
      duration: '0:21',
      title: tv('v2Title'),
      description: tv('v2Desc'),
      src: '/videos/field-kotika-tank.mp4',
      poster: '/images/videos/field-kotika-tank.webp',
    },
    {
      id: 'co2-battery',
      category: tv('v3Category'),
      duration: '0:15',
      title: tv('v3Title'),
      description: tv('v3Desc'),
      src: '/videos/field-co2-battery.mp4',
      poster: '/images/videos/field-co2-battery.webp',
    },
    {
      id: 'press-piping',
      category: tv('v4Category'),
      duration: '0:21',
      title: tv('v4Title'),
      description: tv('v4Desc'),
      src: '/videos/field-press-piping.mp4',
      poster: '/images/videos/field-press-piping.webp',
    },
  ]

  return (
    <div className="bg-white pt-[75px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader
        eyebrow={t('pageBadge')}
        title={t('titlePrefix')}
        titleHighlight={t('titleHighlight')}
        subtitle={t('pageSubtitle')}
      />

      <FieldVideosSection
        eyebrow={tv('eyebrow')}
        titlePrefix={tv('titlePrefix')}
        titleHighlight={tv('titleHighlight')}
        subtitle={tv('subtitle')}
        playLabel={tv('playLabel')}
        pauseLabel={tv('pauseLabel')}
        videos={fieldVideos}
        hideHeader
      />
      <ProjectsGallerySection hideHeader />
      <CTASection />
    </div>
  )
}
