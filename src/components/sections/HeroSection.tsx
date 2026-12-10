import { getTranslations } from 'next-intl/server'
import { preload } from 'react-dom'
import { Link } from '@/i18n/routing'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

const HERO_POSTER = '/images/hero-poster.webp?v=2'

const PARTNER_LOGOS = [
  {
    name: 'Johnson Controls',
    src: '/images/partners/johnson-controls-white.png',
    width: 521,
    height: 230,
    sizeClass: 'h-8 sm:h-10 w-auto',
  },
  {
    name: 'Tyco',
    src: '/images/partners/tyco-white.png',
    width: 492,
    height: 152,
    sizeClass: 'h-5 sm:h-7 w-auto',
  },
  {
    name: 'Tyco Fire & Security',
    src: '/images/partners/tyco-fire-security-white.png',
    width: 588,
    height: 187,
    sizeClass: 'h-7 sm:h-9 w-auto',
  },
  {
    name: 'TOTAL WALTHER Germany',
    src: '/images/partners/total-walther-white.png',
    width: 315,
    height: 131,
    sizeClass: 'h-7 sm:h-9 w-auto',
  },
]

export default async function HeroSection() {
  const t = await getTranslations('hero')

  preload(HERO_POSTER, { as: 'image', fetchPriority: 'high' })

  return (
    <section
      className="relative hero-viewport flex flex-col justify-between overflow-clip bg-industrial-950 text-white pt-20 sm:pt-24"
      aria-label={t('ariaLabel')}
    >
      {/* Saf SSR Arka Plan Videosu */}
      <div className="absolute inset-0 z-0 bg-industrial-950" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_POSTER}
          className="block absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/hero-bg-mobile.mp4?v=2" type="video/mp4" media="(max-width: 768px)" />
          <source src="/videos/hero-bg.mp4?v=2" type="video/mp4" />
        </video>
      </div>

      {/* Kontrast Maskeleri (Sağ tarafta videoyu ferah bırakan yumuşak geçiş) */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#050811]/85 via-[#070b14]/55 to-black/20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-32 z-[1] bg-gradient-to-b from-black/65 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-36 z-[1] bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Ana İçerik */}
      <div className="relative z-10 container-custom w-full my-auto pt-8 sm:pt-12 pb-6 sm:pb-8">
        <div className="max-w-3xl text-left">
          <h1 className="text-[clamp(1.85rem,1.1rem+3.5vw,3.75rem)] font-bold font-display leading-[1.12] tracking-tight drop-shadow-sm">
            <span className="block hero-wipe hero-delay-1 text-white">
              {t('line1')}
            </span>
            <span className="block hero-wipe hero-delay-2">
              {t('line2White') && <span className="text-white">{t('line2White')}</span>}
              <span className="hero-shimmer">{t('line2Brand')}</span>
            </span>
            <span className="block hero-wipe hero-delay-3">
              {t('line3Brand') && <span className="hero-shimmer">{t('line3Brand')}</span>}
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
              className="btn-sheen group min-h-[48px] inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg shadow-lg shadow-brand-600/30 transition-colors duration-200"
            >
              <span>{t('ctaSecondary')}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/iletisim"
              className="btn-sheen min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg border border-white/30 hover:border-white/50 transition-colors duration-200"
            >
              <span>{t('cta')}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Alt 4 Resmi Logo — Kutu/Dikdörtgen Olmadan Doğrudan Videonun Üzerinde */}
      <div className="relative z-10 container-custom w-full pb-24 sm:pb-8 lg:pb-10 animate-hero-line hero-delay-6">
        <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-6 sm:gap-10">
          {PARTNER_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center sm:justify-start opacity-90 hover:opacity-100 transition-opacity duration-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                unoptimized
                className={`block ${logo.sizeClass} object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
