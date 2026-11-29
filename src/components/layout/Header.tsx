'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, usePathname as useNextPathname } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/routing'
import { Menu, X, ChevronDown, ArrowRight, Check } from 'lucide-react'
import Image from 'next/image'
import { clsx } from 'clsx'

function FlagIcon({ code }: { code: 'tr' | 'en' | 'de' }) {
  if (code === 'tr') {
    return (
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" fill="#E30A17" />
        <circle cx="13.5" cy="16" r="6.2" fill="#FFFFFF" />
        <circle cx="15" cy="16" r="4.9" fill="#E30A17" />
        <polygon
          fill="#FFFFFF"
          points="20.8,16 18.4,16.8 19.8,14.7 19.8,17.3 18.4,15.2"
          transform="rotate(-18 20 16)"
        />
      </svg>
    )
  }

  if (code === 'en') {
    return (
      <svg
        viewBox="0 0 32 32"
        className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" fill="#012169" />
        <path d="M0,0 L32,32 M32,0 L0,32" stroke="#FFFFFF" strokeWidth="5.5" />
        <path d="M0,0 L32,32 M32,0 L0,32" stroke="#C8102E" strokeWidth="3" />
        <path d="M16,0 V32 M0,16 H32" stroke="#FFFFFF" strokeWidth="8.5" />
        <path d="M16,0 V32 M0,16 H32" stroke="#C8102E" strokeWidth="5" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 rounded-full overflow-hidden flex-shrink-0"
      aria-hidden="true"
    >
      <rect width="32" height="10.7" y="0" fill="#000000" />
      <rect width="32" height="10.7" y="10.7" fill="#DD0000" />
      <rect width="32" height="10.7" y="21.3" fill="#FFCE00" />
    </svg>
  )
}

const LANGUAGES: { code: 'tr' | 'en' | 'de'; label: string; short: string }[] = [
  { code: 'tr', label: 'Türkçe', short: 'TR' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
]

type NavHref =
  | '/'
  | '/hakkimizda'
  | '/sistemler'
  | '/hizmetler'
  | '/referanslar'
  | '/projeler'
  | '/blog'
  | '/iletisim'

type NavLink = { href: NavHref; label: string }
type NavGroup = { id: string; label: string; links: NavLink[] }

// Shared look for every top level nav item, link or dropdown trigger.
const NAV_ITEM_CLASS =
  'px-2.5 2xl:px-3.5 py-2 rounded-full text-[13.5px] 2xl:text-sm font-medium transition-colors duration-300 ease-in-out whitespace-nowrap outline-none focus:outline-none focus-visible:outline-none'

function navItemTone(active: boolean, isSolid: boolean) {
  if (active) {
    return isSolid
      ? 'bg-industrial-100 text-industrial-950 font-semibold'
      : 'bg-white/15 text-white font-semibold'
  }
  return isSolid
    ? 'text-industrial-800 hover:text-industrial-950 hover:bg-gray-100'
    : 'text-gray-200 hover:text-white hover:bg-white/10'
}

function DesktopNavLink({
  link,
  active,
  isSolid,
}: {
  link: NavLink
  active: boolean
  isSolid: boolean
}) {
  return (
    <Link
      href={link.href}
      onClick={(e) => e.currentTarget.blur()}
      className={clsx(NAV_ITEM_CLASS, navItemTone(active, isSolid))}
    >
      {link.label}
    </Link>
  )
}

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale() as 'tr' | 'en' | 'de'
  const pathname = usePathname()
  const rawPathname = useNextPathname() || ''
  const params = useParams()
  const langHref =
    pathname === '/blog/[slug]'
      ? typeof params?.slug === 'string'
        ? { pathname: '/blog/[slug]' as const, params: { slug: params.slug } }
        : ('/blog' as const)
      : pathname

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const langRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const scrolledRef = useRef(false)

  useEffect(() => {
    setIsMenuOpen(false)
    setIsLangOpen(false)
    setOpenGroup(null)
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [pathname, locale])

  useEffect(() => {
    let ticking = false
    const updateScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0
      // Different thresholds going down and up, so the header cannot
      // flip back and forth around a single scroll position.
      const next = scrolledRef.current ? y > 24 : y > 56
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setIsScrolled(next)
      }
      ticking = false
    }
    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateScroll)
      }
    }
    updateScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (langRef.current && !langRef.current.contains(target)) {
        setIsLangOpen(false)
      }
      if (navRef.current && !navRef.current.contains(target)) {
        setOpenGroup(null)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
        setIsLangOpen(false)
        setOpenGroup(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const homeLink: NavLink = { href: '/', label: t('home') }
  const contactLink: NavLink = { href: '/iletisim', label: t('contact') }

  const navGroups: NavGroup[] = [
    {
      id: 'solutions',
      label: t('solutions'),
      links: [
        { href: '/sistemler', label: t('systems') },
        { href: '/hizmetler', label: t('services') },
      ],
    },
    {
      id: 'company',
      label: t('company'),
      links: [
        { href: '/hakkimizda', label: t('about') },
        { href: '/referanslar', label: t('references') },
        { href: '/projeler', label: t('projects') },
        { href: '/blog', label: t('blog') },
      ],
    },
  ]

  // The mobile panel keeps one flat list; only the desktop nav groups them.
  const navLinks: NavLink[] = [homeLink, ...navGroups.flatMap((g) => g.links), contactLink]

  const normalizedRaw = rawPathname.replace(/^\/(tr|en|de)(?=\/|$)/, '') || '/'
  const hasDarkHero =
    (pathname === '/' && normalizedRaw === '/') ||
    pathname === '/sistemler' ||
    normalizedRaw === '/sistemler' ||
    normalizedRaw === '/systems' ||
    normalizedRaw === '/systeme' ||
    pathname === '/hizmetler' ||
    normalizedRaw === '/hizmetler' ||
    normalizedRaw === '/services' ||
    normalizedRaw === '/leistungen' ||
    pathname === '/blog/[slug]' ||
    normalizedRaw.startsWith('/blog/')

  const isSolid = isScrolled || isMenuOpen || !hasDarkHero
  const logoSize = isSolid ? 'h-9 sm:h-10 lg:h-[44px]' : 'h-10 sm:h-11 lg:h-[52px]'

  return (
    <>
      <div
        className={clsx(
          'fixed inset-0 z-[90] bg-black/40 xl:hidden transition-[opacity,visibility] duration-300 ease-in-out',
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <header
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
        className={clsx(
          'fixed left-0 right-0 z-[100] px-3 sm:px-6 transition-[top] duration-300 ease-in-out',
          isSolid ? 'top-2.5 sm:top-4' : 'top-0'
        )}
      >
        <div
          className={clsx(
            'mx-auto max-w-[1360px] border px-4 sm:px-5 lg:pl-5 lg:pr-6 transition-[background-color,box-shadow,border-color,border-radius,backdrop-filter] duration-300 ease-in-out',
            isSolid
              ? 'bg-white/95 backdrop-blur-md shadow-lg border-gray-200/80 rounded-full'
              : 'bg-transparent backdrop-blur-none shadow-none border-transparent rounded-none'
          )}
        >
          <div
            className={clsx(
              'flex items-center justify-between gap-2.5 transition-[height] duration-300 ease-in-out',
              isSolid ? 'h-16 lg:h-[68px]' : 'h-[72px] lg:h-[86px]'
            )}
          >
            {/* Logo. Both versions stay mounted and cross-fade, so swapping
                the file never flashes while the bar turns into a pill. */}
            <Link
              href="/"
              onClick={(e) => e.currentTarget.blur()}
              className="relative flex items-center flex-shrink-0 outline-none focus:outline-none focus-visible:outline-none"
            >
              <Image
                src="/images/logo-web-white.png?v=3"
                alt="DEKA Teknik"
                width={900}
                height={391}
                priority
                sizes="120px"
                className={clsx(
                  logoSize,
                  'w-auto object-contain transition-[height,opacity] duration-300 ease-in-out',
                  isSolid && 'opacity-0'
                )}
              />
              <Image
                src="/images/logo-web.png?v=3"
                alt=""
                aria-hidden="true"
                width={900}
                height={391}
                priority
                sizes="120px"
                className={clsx(
                  logoSize,
                  'absolute left-0 top-1/2 -translate-y-1/2 w-auto object-contain transition-[height,opacity] duration-300 ease-in-out',
                  !isSolid && 'opacity-0'
                )}
              />
            </Link>

            {/* Desktop Nav */}
            <nav
              ref={navRef}
              className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
              aria-label={t('mainMenuAria')}
            >
              <DesktopNavLink link={homeLink} active={pathname === homeLink.href} isSolid={isSolid} />

              {navGroups.map((group) => {
                const isOpen = openGroup === group.id
                const active = group.links.some((l) => l.href === pathname)
                return (
                  <div key={group.id} className="relative">
                    <button
                      type="button"
                      id={`nav-${group.id}-button`}
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      aria-controls={`nav-${group.id}-menu`}
                      onClick={() => {
                        setOpenGroup(isOpen ? null : group.id)
                        setIsLangOpen(false)
                      }}
                      className={clsx(NAV_ITEM_CLASS, 'flex items-center gap-1.5', navItemTone(active || isOpen, isSolid))}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={clsx('w-3.5 h-3.5 transition-transform duration-200', isOpen && 'rotate-180')}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`nav-${group.id}-menu`}
                        aria-labelledby={`nav-${group.id}-button`}
                        className="absolute left-0 top-full mt-2.5 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 min-w-[230px] text-gray-800"
                      >
                        {group.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpenGroup(null)}
                            className={clsx(
                              'flex items-center justify-between gap-4 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50',
                              pathname === link.href
                                ? 'font-semibold text-industrial-950'
                                : 'font-medium text-gray-700'
                            )}
                          >
                            <span>{link.label}</span>
                            {pathname === link.href && (
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-600" aria-hidden="true" />
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              <DesktopNavLink link={contactLink} active={pathname === contactLink.href} isSolid={isSolid} />
            </nav>


            {/* Sağ: Dil Seçici + Pill CTA */}
            <div className="hidden xl:flex items-center gap-2.5 flex-shrink-0">
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className={clsx(
                    'pl-2 pr-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 border transition-colors duration-300 ease-in-out outline-none',
                    isSolid
                      ? 'bg-white text-industrial-950 border-gray-200 hover:border-gray-300 shadow-sm'
                      : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                  )}
                  aria-label={t('changeLangAria')}
                  aria-expanded={isLangOpen}
                >
                  <FlagIcon code={locale} />
                  <span className="uppercase tracking-wide">{locale}</span>
                  <ChevronDown
                    className={clsx(
                      'w-3.5 h-3.5 transition-transform duration-200',
                      isLangOpen && 'rotate-180'
                    )}
                  />
                </button>

                {isLangOpen && (
                  <div className="absolute right-0 top-full mt-2.5 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 min-w-[180px] text-gray-800">
                    {LANGUAGES.map((lang) => {
                      const isSelected = locale === lang.code
                      return (
                        <Link
                          key={lang.code}
                          href={langHref}
                          locale={lang.code}
                          onClick={() => setIsLangOpen(false)}
                          className={clsx(
                            'flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-gray-50',
                            isSelected ? 'font-semibold text-gray-950' : 'font-medium text-gray-700'
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <FlagIcon code={lang.code} />
                            <span>{lang.label}</span>
                          </span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-brand-600 stroke-[2.5]" aria-hidden="true" />
                          )}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/iletisim"
                onClick={(e) => e.currentTarget.blur()}
                className={clsx(
                  'inline-flex items-center gap-2 text-[13.5px] 2xl:text-sm font-semibold pl-4 pr-2 py-1.5 rounded-full shadow-md transition-colors duration-300 ease-in-out whitespace-nowrap outline-none focus:outline-none focus-visible:outline-none',
                  isSolid
                    ? 'bg-industrial-950 hover:bg-brand-600 text-white'
                    : 'bg-white hover:bg-gray-100 text-industrial-950'
                )}
              >
                <span>{t('getQuote')}</span>
                <span
                  className={clsx(
                    'w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out',
                    isSolid ? 'bg-white text-industrial-950' : 'bg-industrial-950 text-white'
                  )}
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>

            {/* Mobil Menü Butonu (44x44px Dokunmatik Alan) */}
            <button
              type="button"
              className={clsx(
                'xl:hidden w-11 h-11 inline-flex items-center justify-center rounded-full transition-colors duration-300 ease-in-out outline-none',
                isSolid ? 'text-industrial-950 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? t('closeMenuAria') : t('openMenuAria')}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobil Açılır Menü — Tüm Telefon Boyutlarına Uyumlu.
            Panel mount edili kalır; açılış ve kapanış grid satırı 0fr -> 1fr
            geçişiyle animasyon eder. visibility kapalıyken odağı ve ekran
            okuyucuyu dışarıda tutar. */}
        <div
          className={clsx(
            'xl:hidden grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-in-out',
            isMenuOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
          )}
        >
          <div className="overflow-hidden">
            <div className="mt-2 mx-auto max-w-7xl bg-white rounded-2xl border border-gray-200 shadow-2xl max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain">
              <div className="p-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={clsx(
                      'px-4 py-3 rounded-xl text-[15px] font-medium transition-colors flex items-center justify-between',
                      pathname === link.href
                        ? 'text-industrial-950 bg-industrial-100 font-semibold'
                        : 'text-gray-700 hover:text-industrial-950 hover:bg-gray-50'
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    {pathname === link.href && (
                      <span className="w-2 h-2 rounded-full bg-brand-600" aria-hidden="true" />
                    )}
                  </Link>
                ))}

                <div className="pt-3 mt-2 border-t border-gray-100 flex flex-col gap-3">
                  <div className="grid grid-cols-3 gap-2">
                    {LANGUAGES.map((lang) => (
                      <Link
                        key={lang.code}
                        href={langHref}
                        locale={lang.code}
                        onClick={() => setIsMenuOpen(false)}
                        className={clsx(
                          'min-h-[44px] inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-xl border transition-colors',
                          locale === lang.code
                            ? 'border-brand-600 bg-brand-50 text-brand-700'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        )}
                      >
                        <FlagIcon code={lang.code} />
                        <span>{lang.short}</span>
                      </Link>
                    ))}
                  </div>

                  <Link
                    href="/iletisim"
                    className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-3 rounded-xl shadow-sm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{t('getQuote')}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
