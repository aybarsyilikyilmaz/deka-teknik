import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import {
  ArrowRight,
  Flame,
  Droplets,
  Wind,
  Shield,
  Layers,
  Sparkles,
  UtensilsCrossed,
  BellRing,
  Check,
} from 'lucide-react'
import { getFireSystems } from '@/data/dekaData'

const systemIcons = [
  Flame,
  Droplets,
  Wind,
  Shield,
  Layers,
  Sparkles,
  UtensilsCrossed,
  BellRing,
]

export default async function SystemsSection() {
  const locale = await getLocale()
  const t = await getTranslations('systemsSection')
  const fireSystems = getFireSystems(locale)

  return (
    <section
      id="sistemler"
      className="py-20 md:py-28 bg-industrial-50"
      aria-labelledby="systems-title"
    >
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {t('eyebrow')}
              </span>
            </div>
            <h2
              id="systems-title"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {fireSystems.map((sys, index) => {
            const Icon = systemIcons[index] ?? Shield
            const num = String(index + 1).padStart(2, '0')
            return (
              <Link
                key={sys.id}
                href={{ pathname: '/sistemler', hash: sys.id }}
                className="group relative bg-white rounded-2xl border border-gray-200/90 hover:border-brand-300 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-brand-600 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 border border-brand-100 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-colors duration-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-semibold text-gray-300 group-hover:text-brand-400 transition-colors">
                      {num}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 bg-slate-100 group-hover:bg-brand-50 group-hover:text-brand-700 px-2.5 py-1 rounded-full transition-colors">
                    {sys.tag}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-industrial-950 mb-2 leading-snug group-hover:text-brand-700 transition-colors">
                  {sys.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5 flex-1">
                  {sys.summary}
                </p>

                {sys.subItems && sys.subItems.length > 0 && (
                  <ul className="mt-auto pt-4 border-t border-gray-100 space-y-1.5">
                    {sys.subItems.map((sub) => (
                      <li key={sub} className="flex items-start gap-2 text-xs font-medium text-gray-700">
                        <Check className="w-3.5 h-3.5 text-brand-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
