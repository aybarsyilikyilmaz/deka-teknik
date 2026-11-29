import { getLocale, getTranslations } from 'next-intl/server'
import { getServiceSteps } from '@/data/dekaData'
import { Link } from '@/i18n/routing'
import { ArrowRight } from 'lucide-react'

interface ServicesSectionProps {
  variant?: 'white' | 'muted'
}

export default async function ServicesSection({ variant = 'white' }: ServicesSectionProps) {
  const locale = await getLocale()
  const t = await getTranslations('servicesSection')
  const serviceSteps = getServiceSteps(locale)

  const phaseOne = serviceSteps.slice(0, 5)
  const phaseTwo = serviceSteps.slice(5, 10)
  const isMuted = variant === 'muted'

  const phases = [
    {
      label: t('phase1'),
      steps: phaseOne,
    },
    {
      label: t('phase2'),
      steps: phaseTwo,
    },
  ]

  return (
    <section
      id="hizmetler"
      className={`py-20 md:py-28 ${
        isMuted ? 'bg-industrial-50' : 'bg-white'
      }`}
      aria-labelledby="services-title"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {t('eyebrow')}
              </span>
            </div>
            <h2
              id="services-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-industrial-950 leading-[1.12] tracking-tight"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>{' '}
              {t('titleSuffix')}
            </h2>
            <p className="text-base md:text-lg text-gray-600 mt-4">
              {t('subtitle')}
            </p>
          </div>
          <Link
            href="/iletisim"
            className="group inline-flex items-center gap-2.5 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap self-start md:self-auto"
          >
            <span>{t('cta')}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {phases.map((phase) => (
            <div key={phase.label}>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-200">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-600 flex-shrink-0" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-widest text-industrial-800">
                  {phase.label}
                </h3>
              </div>

              <ol className="relative space-y-4 before:absolute before:left-[21px] before:top-4 before:bottom-4 before:w-px before:bg-gray-200">
                {phase.steps.map((item) => (
                  <li key={item.step} className="group relative pl-14">
                    <span className="absolute left-0 top-4 w-11 h-11 rounded-xl bg-white border border-gray-200 text-brand-600 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 font-display font-semibold text-sm flex items-center justify-center shadow-sm transition-all duration-300 z-10">
                      {item.step}
                    </span>

                    <div
                      className={`p-5 rounded-2xl border border-gray-200/80 group-hover:border-brand-300 group-hover:shadow-lg transition-all duration-300 ${
                        isMuted ? 'bg-white' : 'bg-slate-50/70 group-hover:bg-white'
                      }`}
                    >
                      <h4 className="text-base font-semibold text-industrial-950 mb-1 group-hover:text-brand-700 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
