import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import { ArrowRight, ArrowUpRight, Phone, Mail } from 'lucide-react'
import { getCompanyInfo } from '@/data/dekaData'

export default async function CTASection() {
  const locale = await getLocale()
  const t = await getTranslations('cta')
  const companyInfo = getCompanyInfo(locale)

  const directContacts = [
    {
      label: t('line1'),
      value: companyInfo.gsm1,
      href: companyInfo.gsm1Href,
      Icon: Phone,
    },
    {
      label: t('line2'),
      value: companyInfo.gsm2,
      href: companyInfo.gsm2Href,
      Icon: Phone,
    },
    {
      label: t('corpEmail'),
      value: companyInfo.email,
      href: companyInfo.emailHref,
      Icon: Mail,
    },
  ]

  return (
    <section
      className="py-20 md:py-24 bg-white"
      aria-labelledby="cta-title"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Sol: Başlık, Açıklama ve İkili Pill Buton */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                {t('eyebrow')}
              </span>
            </div>

            <h2
              id="cta-title"
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-display text-industrial-950 leading-[1.14] tracking-tight mb-4"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>{' '}
              {t('titleSuffix')}
            </h2>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl mb-8">
              {t('subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/iletisim"
                className="group min-h-[48px] inline-flex items-center justify-between sm:justify-center gap-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base pl-6 pr-2 py-2 rounded-full shadow-md shadow-brand-600/20 hover:shadow-lg transition-colors duration-200"
              >
                <span>{t('button')}</span>
                <span className="w-8 h-8 rounded-full bg-white text-brand-600 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/sistemler"
                className="min-h-[48px] inline-flex items-center justify-center bg-industrial-50 hover:bg-gray-100 text-industrial-900 font-semibold text-sm sm:text-base px-6 py-3 rounded-full border border-gray-200/90 hover:border-gray-300 transition-colors duration-200"
              >
                {t('secondaryButton')}
              </Link>
            </div>
          </div>

          {/* Sağ: Kutusuz Mimari Doğrudan İletişim Satırları */}
          <div className="lg:col-span-5 lg:border-l lg:border-gray-200/90 lg:pl-12">
            <div className="divide-y divide-gray-100">
              {directContacts.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-colors duration-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-gray-500">
                        {label}
                      </div>
                      <div className="text-base font-semibold text-industrial-950 group-hover:text-brand-600 transition-colors">
                        {value}
                      </div>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="w-4 h-4 text-gray-400 group-hover:text-brand-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
