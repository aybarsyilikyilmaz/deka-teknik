import { Suspense } from 'react'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import ContactForm from '@/components/sections/ContactForm'
import { getCompanyInfo, normalizeLocale } from '@/data/dekaData'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

type Props = { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'contact' })
  const companyInfo = getCompanyInfo(locale)
  return buildPageMetadata({
    locale,
    route: 'contact',
    title: `${t('title')} — ${t('subtitle')}`,
    description: `${t('subtitle')} — ${companyInfo.fullName} (${companyInfo.address})`,
  })
}

const MAPS_SEARCH_URL = 'https://www.google.com/maps?q=40.859458,29.372152'

export default async function ContactPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale)
  const loc = normalizeLocale(locale)
  const t = await getTranslations({ locale, namespace: 'contact' })
  const breadcrumbSchema = buildBreadcrumbSchema(loc, [
    { name: t('title'), path: ROUTE_PATHS.contact[loc] },
  ])
  const companyInfo = getCompanyInfo(locale)
  const mapLang = locale === 'de' ? 'de' : locale === 'en' ? 'en' : 'tr'
  const mapsEmbedUrl = `https://www.google.com/maps?q=40.859458,29.372152&hl=${mapLang}&z=17&output=embed`

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `${companyInfo.shortName} — ${t('title')}`,
    url:
      locale === 'tr'
        ? 'https://dekateknik.com/iletisim'
        : locale === 'de'
          ? 'https://dekateknik.com/de/kontakt'
          : 'https://dekateknik.com/en/contact',
    mainEntity: {
      '@type': 'Organization',
      name: companyInfo.fullName,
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
    },
  }

  return (
    <div className="bg-white pt-[75px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />

      <section className="py-14 md:py-[4.5rem] md:pb-24 bg-white">
        <div className="container-custom">
          {/* Ortalanmış Sayfa Başlığı */}
          <div className="flex flex-col items-center text-center mb-10 md:mb-14 px-4">
            <h1 className="text-[1.9rem] md:text-[2.5rem] font-extrabold font-display uppercase tracking-[-0.03em] text-brand-600 leading-[1.15]">
              {t('title')}
            </h1>
            <div
              className="w-[60px] h-[4px] bg-industrial-950 rounded-[2px] mt-[1.1rem]"
              aria-hidden="true"
            />
            <p className="text-[#666666] max-w-[680px] mx-auto mt-4 text-sm sm:text-base font-semibold tracking-wide uppercase">
              {companyInfo.fullName}
            </p>
          </div>

          {/* İletişim Satırları + Harita */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-10 items-stretch">
            <ul className="bg-white border border-[#ececec] rounded-[14px] divide-y divide-[#f0f0f0] flex flex-col justify-between">
              {/* Adres */}
              <li className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span
                    className="w-10 h-10 rounded-[10px] bg-[#fdf1f1] text-brand-600 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <MapPin className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-wider text-[#8a8a8a]">
                      {t('headquarters')}
                    </span>
                    <span className="block text-[0.98rem] font-medium text-industrial-950 leading-snug mt-0.5">
                      {companyInfo.address}
                    </span>
                  </div>
                </div>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group self-start sm:self-center ml-14 sm:ml-0 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>{t('locationBtn')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </li>

              {/* GSM 1 */}
              <li className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span
                    className="w-10 h-10 rounded-[10px] bg-[#fdf1f1] text-brand-600 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Phone className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-wider text-[#8a8a8a]">
                      {t('line1Label')}
                    </span>
                    <span className="block text-[0.98rem] font-semibold text-industrial-950 leading-snug mt-0.5">
                      {companyInfo.gsm1}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center ml-14 sm:ml-0">
                  <a
                    href={companyInfo.gsm1Href}
                    className="group inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>{t('callBtn')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="https://wa.me/905336582401"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-brand-600" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </li>

              {/* GSM 2 */}
              <li className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span
                    className="w-10 h-10 rounded-[10px] bg-[#fdf1f1] text-brand-600 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Phone className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-wider text-[#8a8a8a]">
                      {t('line2Label')}
                    </span>
                    <span className="block text-[0.98rem] font-semibold text-industrial-950 leading-snug mt-0.5">
                      {companyInfo.gsm2}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center ml-14 sm:ml-0">
                  <a
                    href={companyInfo.gsm2Href}
                    className="group inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>{t('callBtn')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="https://wa.me/905325721261"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-brand-600" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </li>

              {/* E-posta */}
              <li className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <span
                    className="w-10 h-10 rounded-[10px] bg-[#fdf1f1] text-brand-600 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <Mail className="w-[18px] h-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-wider text-[#8a8a8a]">
                      {t('emailLabel')}
                    </span>
                    <span className="block text-[0.98rem] font-medium text-industrial-950 leading-snug mt-0.5 break-all">
                      {companyInfo.email}
                    </span>
                  </div>
                </div>
                <a
                  href={companyInfo.emailHref}
                  className="group self-start sm:self-center ml-14 sm:ml-0 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-industrial-950 border border-[#ececec] hover:border-brand-600 hover:text-brand-600 hover:bg-[#fdf1f1] px-3.5 py-2 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>{t('mailBtn')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </li>

              {/* Distribütörlük & Çalışma Düzeni */}
              <li className="p-5 sm:px-6 flex items-start gap-4">
                <span
                  className="w-10 h-10 rounded-[10px] bg-[#fdf1f1] text-brand-600 flex items-center justify-center flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <ShieldCheck className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <span className="block text-[0.75rem] font-semibold uppercase tracking-wider text-[#8a8a8a]">
                    {t('distributorLabel')}
                  </span>
                  <span className="block text-[0.95rem] font-medium text-industrial-950 leading-snug mt-0.5">
                    {companyInfo.distributor}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 mt-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-600 flex-shrink-0" aria-hidden="true" />
                    <span>{t('workingHours')}</span>
                  </span>
                </div>
              </li>
            </ul>

            {/* Canlı Google Harita */}
            <div className="bg-[#f3f3f3] border border-[#ececec] rounded-[14px] min-h-[380px] lg:min-h-[460px] overflow-hidden">
              <iframe
                src={mapsEmbedUrl}
                title={t('mapTitle')}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Teknik Keşif ve Teklif Formu Bölümü */}
          <div
            id="teklif-formu"
            className="mt-16 md:mt-20 pt-16 md:pt-20 border-t border-[#ececec] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            <div className="lg:col-span-4">
              <span className="block text-brand-600 text-xs font-bold uppercase tracking-widest mb-2.5">
                {t('formEyebrow')}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold font-display text-industrial-950 leading-tight tracking-tight">
                {t('formTitle')}
              </h2>
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed mt-4">
                {t('formDesc1')}
              </p>
              <p className="text-sm text-[#666666] leading-relaxed mt-3">
                {t('formDesc2')}
              </p>
            </div>

            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="bg-white rounded-[14px] border border-[#ececec] p-8 text-sm text-gray-500">
                    {t('formLoading')}
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
