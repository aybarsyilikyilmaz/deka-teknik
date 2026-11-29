import { getTranslations } from 'next-intl/server'
import { preload } from 'react-dom'
import { Link } from '@/i18n/routing'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

// Videonun ilk karesi: sayfa açılır açılmaz <head> preload ile anında görünür, video yüklenince sıfır JS beklemeyle oynamaya başlar.
const HERO_POSTER = '/images/hero-poster.webp'

export default async function HeroSection() {
  const t = await getTranslations('hero')

  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' })

  const heroPillars = [
    {
      title: t('pillars.waltherTitle'),
      subtitle: t('pillars.waltherSubtitle'),
      image: '/images/pillars/pillar-walther.png',
    },
    {
      title: t('pillars.expTitle'),
      subtitle: t('pillars.expSubtitle'),
      image: '/images/pillars/pillar-experience.png',
    },
    {
      title: t('pillars.stdTitle'),
      subtitle: t('pillars.stdSubtitle'),
      image: '/images/pillars/pillar-standards.png',
    },
    {
      title: t('pillars.serviceTitle'),
      subtitle: t('pillars.serviceSubtitle'),
      image: '/images/pillars/pillar-service.png',
    },
  ]

  return (
    <section
      className="relative hero-viewport flex flex-col justify-between overflow-hidden bg-industrial-950 text-white pt-20"
      aria-label={t('ariaLabel')}
    >
      {/* Saf SSR Video Hero (toker-makine mimarisi: mobil için ayrı hafif kaynak, sıfır JS hydration gecikmesi) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-industrial-950" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/hero-bg-mobile.mp4" type="video/mp4" media="(max-width: 768px)" />
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Karanlık kontrast katmanları (sol metin alanı, üst menü ve alt bar için net okunabilirlik) */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-black/85 via-black/60 to-black/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28 z-[1] bg-gradient-to-b from-black/65 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-48 z-[1] bg-gradient-to-t from-black/85 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* İçerik */}
      <div className="relative z-10 container-custom w-full my-auto pt-8 sm:pt-12 pb-6 sm:pb-8">
        <div className="max-w-3xl text-left">
          <h1 className="text-[clamp(1.85rem,1.1rem+3.5vw,3.75rem)] font-extrabold font-display leading-[1.12] tracking-tight drop-shadow-sm">
            <span className="block animate-hero-line hero-delay-1 text-white">
              {t('line1')}
            </span>
            <span className="block animate-hero-line hero-delay-2">
              {t('line2White') && <span className="text-white">{t('line2White')}</span>}
              <span className="text-brand-500">{t('line2Brand')}</span>
            </span>
            <span className="block animate-hero-line hero-delay-3">
              <span className="text-brand-500">{t('line3Brand')}</span>
              <span className="text-white">{t('line3White')}</span>
            </span>
          </h1>

          <p
            className="animate-hero-line hero-delay-4 mt-5 sm:mt-6 text-[15px] sm:text-lg text-gray-200 leading-relaxed max-w-2xl"
            style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
          >
            {t('subtitle')}
          </p>

          {/* CTA Butonları */}
          <div className="animate-hero-line hero-delay-5 mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              href="/sistemler"
              className="group min-h-[48px] inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg shadow-lg shadow-brand-600/30 transition-colors duration-200"
            >
              <span>{t('ctaSecondary')}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/iletisim"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg border border-white/30 hover:border-white/50 transition-colors duration-200"
            >
              <span>{t('cta')}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Alt 4'lü Özellik Barı */}
      <div className="relative z-10 container-custom w-full pb-6 sm:pb-8 lg:pb-10 animate-hero-line hero-delay-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl bg-industrial-950/80 lg:bg-black/55 lg:backdrop-blur-md border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 overflow-hidden shadow-2xl">
          {heroPillars.map(({ title, subtitle, image }) => (
            <div
              key={title}
              className="group flex items-center gap-3.5 sm:gap-4 px-4 sm:px-5 py-3.5 sm:py-4 lg:py-5 hover:bg-white/[0.06] transition-colors duration-200"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm p-1.5">
                <Image
                  src={image}
                  alt={title}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-white leading-snug">
                  {title}
                </div>
                <div className="text-xs text-gray-300 mt-0.5 leading-snug">
                  {subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
