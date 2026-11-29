import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import { Mail, Phone, MapPin } from 'lucide-react'
import Image from 'next/image'
import { getCompanyInfo, getFireSystems } from '@/data/dekaData'

export default async function Footer() {
  const locale = await getLocale()
  const t = await getTranslations()
  const companyInfo = getCompanyInfo(locale)
  const fireSystems = getFireSystems(locale)
  const currentYear = new Date().getFullYear()

  const companyLinks = [
    { label: t('nav.home'), href: '/' as const },
    { label: t('nav.about'), href: '/hakkimizda' as const },
    { label: t('nav.systems'), href: '/sistemler' as const },
    { label: t('nav.services'), href: '/hizmetler' as const },
    { label: t('nav.references'), href: '/referanslar' as const },
    { label: t('nav.projects'), href: '/projeler' as const },
    { label: 'Blog', href: '/blog' as const },
    { label: t('nav.contact'), href: '/iletisim' as const },
  ]

  return (
    <footer
      className="bg-industrial-950 text-gray-300 border-t border-white/10"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="container-custom pt-16 pb-8 lg:pt-20 lg:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_0.85fr_1.2fr] gap-10 lg:gap-8 items-start">
          {/* Sol Marka Sütunu — Tam Ortalanmış */}
          <div className="flex flex-col items-center text-center mx-auto">
            <Link href="/" className="inline-flex justify-center mb-4">
              <Image
                src="/images/logo-web-white.png?v=3"
                alt="DEKA Teknik"
                width={900}
                height={391}
                sizes="150px"
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="text-xs font-semibold text-gray-200 leading-relaxed max-w-[270px] mb-3">
              {companyInfo.fullName}
            </p>

            <span className="w-8 h-0.5 bg-brand-600 rounded-full mb-3" aria-hidden="true" />

            <p className="text-xs text-gray-400 leading-relaxed max-w-[270px]">
              {companyInfo.distributor}. {companyInfo.motto}
            </p>
          </div>

          {/* Sistemler / Ürünler */}
          <div className="w-fit mx-auto sm:mx-0 lg:mx-auto">
            <div className="text-center mb-5">
              <h3 className="text-white font-semibold text-xs uppercase tracking-widest">
                {t('footer.systemsHeading')}
              </h3>
              <span
                className="block w-8 h-0.5 bg-brand-600 rounded-full mx-auto mt-2"
                aria-hidden="true"
              />
            </div>
            <ul className="space-y-2.5 text-left">
              {fireSystems.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <Link
                    href={{ pathname: '/sistemler', hash: item.id }}
                    className="text-sm text-gray-400 hover:text-white transition-colors leading-snug inline-block"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal Menü */}
          <div className="w-fit mx-auto sm:mx-0 lg:mx-auto">
            <div className="text-center mb-5">
              <h3 className="text-white font-semibold text-xs uppercase tracking-widest">
                {t('footer.menuHeading')}
              </h3>
              <span
                className="block w-8 h-0.5 bg-brand-600 rounded-full mx-auto mt-2"
                aria-hidden="true"
              />
            </div>
            <ul className="space-y-2.5 text-left">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <address className="not-italic w-fit mx-auto sm:mx-0 lg:mx-auto">
            <div className="text-center mb-5">
              <h3 className="text-white font-semibold text-xs uppercase tracking-widest">
                {t('contact.title')}
              </h3>
              <span
                className="block w-8 h-0.5 bg-brand-600 rounded-full mx-auto mt-2"
                aria-hidden="true"
              />
            </div>
            <ul className="space-y-3.5 text-left">
              <li>
                <a
                  href="https://www.google.com/maps?q=40.859458,29.372152"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-white transition-colors max-w-[260px]"
                >
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  <span className="leading-relaxed">{companyInfo.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.gsm1Href}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  <span>GSM (1): {companyInfo.gsm1}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.gsm2Href}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  <span>GSM (2): {companyInfo.gsm2}</span>
                </a>
              </li>
              <li>
                <a
                  href={companyInfo.emailHref}
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0 text-brand-500" aria-hidden="true" />
                  <span>{companyInfo.email}</span>
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Alt Bar: Sol Telif + Sağ anveb */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © {currentYear} {companyInfo.fullName} {t('footer.rights')}
          </p>

          <a
            href="https://anveb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] text-gray-400 hover:text-white transition-colors duration-300"
          >
            {locale !== 'tr' && <span>{t('footer.developedBy')}</span>}
            <span
              className="block w-[3.1716rem] h-[0.95rem] bg-current"
              style={{
                WebkitMask: 'url(/anveb-bbg.svg) 50% / contain no-repeat',
                mask: 'url(/anveb-bbg.svg) 50% / contain no-repeat',
              }}
            >
              <span className="sr-only">anveb</span>
            </span>
            {locale === 'tr' && <span>{t('footer.developedBy')}</span>}
          </a>
        </div>
      </div>
    </footer>
  )
}
