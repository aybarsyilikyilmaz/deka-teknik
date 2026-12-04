import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import DischargeVideoSection from '@/components/sections/DischargeVideoSection'
import SystemsSection from '@/components/sections/SystemsSection'
import ServicesSection from '@/components/sections/ServicesSection'
import ReferencesSection from '@/components/sections/ReferencesSection'
import ProjectsGallerySection from '@/components/sections/ProjectsGallerySection'
import BlogSection from '@/components/sections/BlogSection'
import CTASection from '@/components/sections/CTASection'
import type { Metadata } from 'next'
import { getCompanyInfo, getFireSystems } from '@/data/dekaData'

type Props = {
  params: { locale: string }
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' })

  return {
    title: t('homeTitle'),
    description: t('homeDescription'),
    alternates: {
      canonical: locale === 'tr' ? 'https://dekateknik.com' : `https://dekateknik.com/${locale}`,
      languages: {
        tr: 'https://dekateknik.com',
        en: 'https://dekateknik.com/en',
        de: 'https://dekateknik.com/de',
        'x-default': 'https://dekateknik.com',
      },
    },
  }
}

export default async function HomePage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'seo' })
  const companyInfo = getCompanyInfo(locale)
  const fireSystems = getFireSystems(locale)

  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${companyInfo.domain}/#localbusiness`,
    name: companyInfo.fullName,
    alternateName: companyInfo.shortName,
    description: t('homeDescription'),
    url: locale === 'tr' ? companyInfo.domain : `${companyInfo.domain}/${locale}`,
    telephone: '+90-533-658-24-01',
    email: companyInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Cumhuriyet Mah. Gümüş Sk. 5/24',
      addressLocality: 'Çayırova',
      addressRegion: 'Kocaeli',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.859458,
      longitude: 29.372152,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t('homeTitle'),
      itemListElement: fireSystems.map((sys) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: sys.title },
      })),
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      <HeroSection />
      <AboutSection />
      <div className="cv-auto">
        <DischargeVideoSection />
      </div>
      <div className="cv-auto">
        <SystemsSection />
      </div>
      <div className="cv-auto">
        <ServicesSection />
      </div>
      <div className="cv-auto">
        <ReferencesSection />
      </div>
      <div className="cv-auto">
        <ProjectsGallerySection />
      </div>
      <div className="cv-auto">
        <BlogSection />
      </div>
      <CTASection />
    </>
  )
}
