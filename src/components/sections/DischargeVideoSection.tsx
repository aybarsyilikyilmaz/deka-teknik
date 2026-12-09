import { getTranslations } from 'next-intl/server'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from '@/i18n/routing'
import DischargeVideoPlayer from './DischargeVideoPlayer'

export default async function DischargeVideoSection() {
  const t = await getTranslations('dischargeShowcase')

  const millPoints = [t('point1'), t('point2'), t('point3')]
  const pressPoints = [t('pressPoint1'), t('pressPoint2'), t('pressPoint3')]

  return (
    <section
      className="pt-4 pb-20 md:pb-28 bg-white overflow-x-clip"
      aria-labelledby="discharge-showcase-title"
    >
      <div className="container-custom space-y-20 md:space-y-28">
        {/* 1. Satır: Solda Yazı, Sağda Alüminyum Haddehane CO2 Testi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 min-w-0">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {t('eyebrow')}
              </span>
            </div>

            <h2
              id="discharge-showcase-title"
              className="text-3xl md:text-4xl font-bold font-display text-industrial-950 leading-[1.14] tracking-tight"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>{' '}
              {t('titleSuffix')}
            </h2>

            <p className="text-gray-600 leading-relaxed text-base mt-4">
              {t('description')}
            </p>

            <ul className="mt-6 space-y-3">
              {millPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-industrial-800">
                  <CheckCircle2
                    className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/projeler"
              className="group inline-flex items-center gap-2.5 mt-7 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>{t('cta')}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="lg:col-span-7 min-w-0 lg:-mr-10 xl:-mr-24">
            <DischargeVideoPlayer
              poster="/images/sondurme-poster.webp"
              src="/videos/sondurme-test.mp4"
              pauseLabel={t('pauseVideo')}
              playLabel={t('playVideo')}
            />
          </div>
        </div>

        {/* 2. Satır: Solda Rotogravür Baskı Hattı CO2 Testi, Sağda Yazı */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 min-w-0 lg:-ml-10 xl:-ml-24 order-2 lg:order-1">
            <DischargeVideoPlayer
              poster="/images/videos/field-press-discharge.webp"
              src="/videos/field-press-discharge.mp4"
              pauseLabel={t('pauseVideo')}
              playLabel={t('playVideo')}
            />
          </div>

          <div className="lg:col-span-5 min-w-0 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {t('pressEyebrow')}
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold font-display text-industrial-950 leading-[1.14] tracking-tight">
              {t('pressTitlePrefix')}{' '}
              <span className="text-brand-600">{t('pressTitleHighlight')}</span>{' '}
              {t('pressTitleSuffix')}
            </h2>

            <p className="text-gray-600 leading-relaxed text-base mt-4">
              {t('pressDescription')}
            </p>

            <ul className="mt-6 space-y-3">
              {pressPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-industrial-800">
                  <CheckCircle2
                    className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/projeler"
              className="group inline-flex items-center gap-2.5 mt-7 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>{t('pressCta')}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
