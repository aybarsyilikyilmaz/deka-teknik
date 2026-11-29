import { getLocale, getTranslations } from 'next-intl/server'
import { ShieldCheck, Wrench, Award, GraduationCap, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { getCompanyInfo } from '@/data/dekaData'

export default async function AboutSection() {
  const locale = await getLocale()
  const t = await getTranslations('about')
  const companyInfo = getCompanyInfo(locale)

  const pillars = [
    {
      title: t('pillars.p1Title'),
      description: t('pillars.p1Desc'),
      Icon: ShieldCheck,
    },
    {
      title: t('pillars.p2Title'),
      description: t('pillars.p2Desc'),
      Icon: Award,
    },
    {
      title: t('pillars.p3Title'),
      description: t('pillars.p3Desc'),
      Icon: Wrench,
    },
    {
      title: t('pillars.p4Title'),
      description: t('pillars.p4Desc'),
      Icon: GraduationCap,
    },
  ]

  return (
    <section
      id="hakkimizda"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="about-title"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="about-title"
              className="text-3xl md:text-4xl lg:text-[2.65rem] font-bold font-display text-industrial-950 leading-[1.13] tracking-tight"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>{' '}
              {t('titleSuffix')}
            </h2>
            <p className="text-gray-700 leading-relaxed text-base mt-5">{t('description')}</p>
            <p className="text-gray-600 leading-relaxed text-base mt-3.5">
              {t('descriptionSecondary')}
            </p>
            <p className="font-display text-lg font-medium text-industrial-950 mt-7 pl-4 border-l-2 border-brand-600">
              &ldquo;{companyInfo.motto}&rdquo;
            </p>
            <Link
              href="/hakkimizda"
              className="group inline-flex items-center gap-2.5 mt-8 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>{t('profileCta')}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-gray-200 self-center">
            {pillars.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="group p-7 md:p-8 border-r border-b border-gray-200 hover:bg-industrial-50 transition-colors duration-300"
              >
                <Icon className="w-6 h-6 text-brand-600" aria-hidden="true" />
                <h3 className="text-base font-semibold text-industrial-950 mt-5 leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
