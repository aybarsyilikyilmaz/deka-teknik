import { getLocale, getTranslations } from 'next-intl/server'
import { MapPin, ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { getReferences } from '@/data/dekaData'

interface ReferencesSectionProps {
  showAll?: boolean
  hideHeader?: boolean
}

const FEATURED_LOGOS = [
  { name: 'Mercedes-Benz Türk A.Ş.', src: '/images/references/mercedes.webp', sizeClass: 'h-[30px] max-w-[145px]' },
  { name: 'Dürr AG', src: '/images/references/durr.png?v=2', sizeClass: 'h-[36px] max-w-[125px]' },
  { name: 'Sturm Gruppe', src: '/images/references/sturm.svg?v=2', sizeClass: 'h-[32px] max-w-[130px]' },
  { name: 'Ford Otosan A.Ş.', src: '/images/references/ford.svg?v=2', sizeClass: 'h-[40px] max-w-[120px]' },
  { name: 'Eisenmann Masch. KG', src: '/images/references/eisenmann.svg?v=2', sizeClass: 'h-[18px] max-w-[135px]' },
  { name: 'MAN Türkiye A.Ş.', src: '/images/references/man.svg?v=2', sizeClass: 'h-[36px] max-w-[110px]' },
  { name: 'Jantsa Jant San. A.Ş.', src: '/images/references/jantsa.svg?v=2', sizeClass: 'h-[22px] max-w-[130px]' },
  { name: 'Assan Alüminyum A.Ş.', src: '/images/references/assan.png?v=2', sizeClass: 'h-[22px] max-w-[135px]' },
  { name: 'Panda Alüminyum A.Ş.', src: '/images/references/panda.svg', sizeClass: 'h-[36px] max-w-[130px]' },
  { name: 'Teknik Alüminyum San. A.Ş.', src: '/images/references/teknik.png?v=3', sizeClass: 'h-[38px] max-w-[135px]' },
  { name: 'Cihan Metal Endüstri A.Ş.', src: '/images/references/cihan.svg?v=2', sizeClass: 'h-[32px] max-w-[130px]' },
  { name: 'Asaş Alüminyum A.Ş.', src: '/images/references/asas.svg?v=2', sizeClass: 'h-[26px] max-w-[120px]' },
  { name: 'PMS Metal Profil Alüminyum A.Ş.', src: '/images/references/pms.svg?v=2', sizeClass: 'h-[34px] max-w-[125px]' },
  { name: 'İspak Esnek Ambalaj San. A.Ş.', src: '/images/references/ispak.png?v=2', sizeClass: 'h-[24px] max-w-[125px]' },
  { name: 'Ecoplast Plastik Ambalaj A.Ş.', src: '/images/references/ecoplast.svg?v=2', sizeClass: 'h-[30px] max-w-[135px]' },
  { name: 'BSH Ev Aletleri A.Ş.', src: '/images/references/bsh.svg?v=2', sizeClass: 'h-[28px] max-w-[125px]' },
  { name: 'Bufer-Legrand Elektrik A.Ş.', src: '/images/references/legrand.svg?v=2', sizeClass: 'h-[26px] max-w-[125px]' },
  { name: 'Eczacıbaşı / VitrA', src: '/images/references/vitra.svg?v=2', sizeClass: 'h-[24px] max-w-[115px]' },
  { name: 'Lider Flexible Ambalaj', src: '/images/references/lidersan.png?v=3', sizeClass: 'h-12 sm:h-14 max-w-[140px]' },
  { name: 'Saray Alüminyum A.Ş.', src: '/images/references/saray.svg?v=2', sizeClass: 'h-[22px] max-w-[130px]' },
]

export default async function ReferencesSection({
  showAll = false,
  hideHeader = false,
}: ReferencesSectionProps) {
  const locale = await getLocale()
  const t = await getTranslations('referencesSection')
  const allReferences = getReferences(locale)
  const items = showAll ? allReferences : allReferences.slice(0, 12)

  return (
    <section
      id="referanslar"
      className={hideHeader ? 'py-14 md:py-20 bg-industrial-50' : 'py-20 md:py-28 bg-industrial-50'}
      aria-labelledby={hideHeader ? undefined : 'references-title'}
    >
      <div className="container-custom">
        {!hideHeader && (
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {t('eyebrow')}
              </span>
            </div>
            <h2
              id="references-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-industrial-950 leading-[1.12] tracking-tight"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>{' '}
              {t('titleSuffix')}
            </h2>
            <p className="text-gray-600 mt-4 text-base md:text-lg">
              {t('subtitle')}
            </p>
          </div>
        )}

        {/* Gerçek Marka Logoları Şeridi */}
        <div className={`grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3.5 ${showAll ? 'mb-10' : ''}`}>
          {FEATURED_LOGOS.map((logo) => (
            <div
              key={logo.name}
              title={logo.name}
              className="group bg-white rounded-2xl border border-gray-200/90 h-20 sm:h-24 px-4 sm:px-5 flex items-center justify-center shadow-sm hover:shadow-md hover:border-brand-300 transition-all duration-300"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.name}
                width={150}
                height={48}
                loading="lazy"
                decoding="async"
                className={`${logo.sizeClass} max-h-full max-w-full w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
              />
            </div>
          ))}
        </div>

        {/* Tesis, Sektör & Lokasyon Listesi — yalnızca /referanslar sayfasında */}
        {showAll && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((ref, index) => {
              const num = String(index + 1).padStart(2, '0')
              return (
                <div
                  key={`${ref.company}-${ref.location}`}
                  className="group relative p-5 rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:shadow-lg hover:border-brand-300 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-display text-xs font-semibold text-brand-600 tracking-wider">
                        {num}
                      </span>
                      <span className="text-[11px] font-semibold text-industrial-700 bg-industrial-50 border border-gray-200/80 px-2.5 py-0.5 rounded-full truncate">
                        {ref.sector}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
                      <MapPin className="w-3 h-3 text-brand-600 flex-shrink-0" aria-hidden="true" />
                      <span>{ref.location}</span>
                    </div>
                  </div>

                  <h3 className="text-[15px] font-semibold text-industrial-950 leading-snug group-hover:text-brand-700 transition-colors">
                    {ref.company}
                  </h3>
                </div>
              )
            })}
          </div>
        )}

        {!showAll && allReferences.length > 12 && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/referanslar"
              className="group inline-flex items-center gap-2.5 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>{t('viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
