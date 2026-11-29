import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/routing'
import { ArrowRight } from 'lucide-react'
import { AppLocale, normalizeLocale } from '@/data/dekaData'

const NOT_FOUND_COPY: Record<
  AppLocale,
  { badge: string; title: string; desc: string; homeBtn: string; systemsBtn: string }
> = {
  tr: {
    badge: 'HATA 404',
    title: 'Aradığınız Sayfa Bulunamadı',
    desc: 'Bağlantı taşınmış veya kaldırılmış olabilir. Ana sayfaya dönebilir veya yangın söndürme sistemlerimizi inceleyebilirsiniz.',
    homeBtn: 'Ana Sayfaya Dön',
    systemsBtn: 'Sistemleri İncele',
  },
  en: {
    badge: 'ERROR 404',
    title: 'Page Not Found',
    desc: 'The link you followed may have moved or no longer exists. Return to the homepage or explore our industrial fire protection systems.',
    homeBtn: 'Back to Home',
    systemsBtn: 'Explore Systems',
  },
  de: {
    badge: 'FEHLER 404',
    title: 'Seite nicht gefunden',
    desc: 'Die angeforderte Seite wurde möglicherweise verschoben oder existiert nicht mehr. Kehren Sie zur Startseite zurück oder entdecken Sie unsere Löschsysteme.',
    homeBtn: 'Zur Startseite',
    systemsBtn: 'Systeme entdecken',
  },
}

export default async function NotFound() {
  let loc: AppLocale = 'tr'
  try {
    loc = normalizeLocale(await getLocale())
  } catch {
    loc = 'tr'
  }
  const c = NOT_FOUND_COPY[loc]

  return (
    <div className="bg-white pt-[75px]">
      <section className="py-24 md:py-32 bg-white">
        <div className="container-custom text-center max-w-xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-200 px-3.5 py-1.5 rounded-full mb-4">
            {c.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold font-display text-industrial-950 tracking-tight leading-tight">
            {c.title}
          </h1>
          <p className="text-base text-gray-600 leading-relaxed mt-4 mb-8">
            {c.desc}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              href="/"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition-colors"
            >
              <span>{c.homeBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/sistemler"
              className="min-h-[48px] inline-flex items-center justify-center bg-industrial-50 hover:bg-gray-100 text-industrial-900 font-semibold text-sm px-7 py-3.5 rounded-full border border-gray-200 transition-colors"
            >
              {c.systemsBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
