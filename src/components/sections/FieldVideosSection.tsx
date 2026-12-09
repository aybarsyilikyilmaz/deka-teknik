'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

export interface FieldVideoCardItem {
  id: string
  category: string
  duration: string
  title: string
  description: string
  src: string
  poster: string
}

interface FieldVideosSectionProps {
  eyebrow: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  playLabel: string
  pauseLabel: string
  videos: FieldVideoCardItem[]
  hideHeader?: boolean
}

export default function FieldVideosSection({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  playLabel,
  pauseLabel,
  videos,
  hideHeader = false,
}: FieldVideosSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [shouldAutoPlay, setShouldAutoPlay] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const active = videos[activeIndex] ?? videos[0]

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.load()
    if (shouldAutoPlay) {
      const p = v.play()
      if (p) {
        p.catch(() => {
          setIsPlaying(false)
        })
      }
    } else {
      setIsPlaying(false)
    }
  }, [active.src, shouldAutoPlay])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
    } else {
      v.pause()
    }
  }

  function goTo(index: number) {
    const next = (index + videos.length) % videos.length
    if (next === activeIndex) {
      togglePlay()
      return
    }
    setShouldAutoPlay(true)
    setActiveIndex(next)
  }

  return (
    <section
      className={hideHeader ? 'pt-2 pb-12 md:pt-4 md:pb-16 bg-white' : 'py-10 md:py-16 bg-white'}
      aria-labelledby={hideHeader ? undefined : 'field-videos-title'}
    >
      <div className="container-custom">
        {/* Başlık */}
        {!hideHeader && (
          <div className="max-w-2xl mb-7 md:mb-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-600 uppercase tracking-widest">
                {eyebrow}
              </span>
            </div>
            <h2
              id="field-videos-title"
              className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-industrial-950 leading-[1.14] tracking-tight"
            >
              {titlePrefix} <span className="text-brand-600">{titleHighlight}</span>
            </h2>
            <p className="text-sm md:text-base text-gray-600 mt-3">{subtitle}</p>
          </div>
        )}

        {/* Video Sahnesi: Mobilde tam ekran genişliğinde ve engelsiz, masaüstünde sinematik */}
        <div className="-mx-4 sm:mx-0">
          <div className="relative w-full aspect-[4/3] sm:aspect-video max-h-[580px] sm:rounded-2xl md:rounded-3xl overflow-hidden bg-industrial-950 shadow-xl md:shadow-2xl shadow-industrial-950/15 sm:ring-1 sm:ring-black/5">
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="metadata"
              poster={active.poster}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
              className="block w-full h-full object-cover cursor-pointer"
            >
              <source src={active.src} type="video/mp4" />
            </video>

            {/* Masaüstü alt yumuşak karartma — mobilde kapalı, video tamamen açık */}
            <div
              className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />

            {/* Duraklatılmışken merkez oynat butonu */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={`${playLabel}: ${active.title}`}
                className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors duration-200"
              >
                <span className="inline-flex h-14 w-14 md:h-[72px] md:w-[72px] items-center justify-center rounded-full bg-white/95 hover:bg-brand-600 text-industrial-950 hover:text-white shadow-2xl shadow-black/40 transition-all duration-200 hover:scale-105">
                  <Play className="h-6 w-6 md:h-7 md:w-7 translate-x-0.5 fill-current" aria-hidden="true" />
                </span>
              </button>
            )}

            {/* Mobilde yalnızca oynarken sağ altta küçük durdur ikonu */}
            {isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={pauseLabel}
                className="md:hidden absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md border border-white/20"
              >
                <Pause className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {/* Masaüstü Alt Bilgi + Cam Efektli Kontroller */}
            <div className="hidden md:flex absolute inset-x-0 bottom-0 p-7 lg:p-8 items-end justify-between gap-6 pointer-events-none">
              <div className="max-w-2xl">
                <p className="text-[11px] font-mono font-semibold tracking-widest text-white/75 mb-1.5">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')} · {active.duration}
                </p>
                <h3 className="text-xl lg:text-2xl font-semibold font-display text-white leading-snug tracking-tight">
                  {active.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mt-1.5 line-clamp-2">
                  {active.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 pointer-events-auto">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? pauseLabel : playLabel}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-brand-600 text-white backdrop-blur-md border border-white/20 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-0.5 fill-current" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Önceki video"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Sonraki video"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-md border border-white/20 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobil Video Bilgisi ve Kontroller (Videonun Altında — Görüntüyü Kapatmaz) */}
        <div className="md:hidden mt-4 pb-2">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-xs font-mono font-semibold text-brand-600">
              {String(activeIndex + 1).padStart(2, '0')} / {String(videos.length).padStart(2, '0')} · {active.duration}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Önceki video"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-industrial-950 active:border-brand-600"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Sonraki video"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-industrial-950 active:border-brand-600"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <h3 className="text-base font-bold font-display text-industrial-950 leading-snug">
            {active.title}
          </h3>
          <p className="text-xs text-gray-600 leading-relaxed mt-1">
            {active.description}
          </p>
        </div>

        {/* Alt Bölüm Seçici Şerit */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {videos.map((item, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-pressed={isSelected}
                className="group text-left focus:outline-none"
              >
                <div className="h-[3px] w-full rounded-full bg-gray-200 overflow-hidden mb-2.5">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isSelected ? 'w-full bg-brand-600' : 'w-0 group-hover:w-1/3 bg-gray-400'
                    }`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3">
                  <div
                    className={`relative w-full sm:w-24 aspect-video shrink-0 rounded-lg overflow-hidden bg-industrial-900 transition-opacity duration-200 ${
                      isSelected ? 'opacity-100 shadow-md' : 'opacity-65 group-hover:opacity-100'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.poster}
                      alt={item.title}
                      loading="lazy"
                      className="block w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1 w-full">
                    <span
                      className={`block text-[11px] font-mono font-semibold mb-0.5 ${
                        isSelected ? 'text-brand-600' : 'text-gray-400'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {item.duration}
                    </span>
                    <p
                      className={`text-xs sm:text-[13px] leading-snug line-clamp-2 transition-colors ${
                        isSelected
                          ? 'text-industrial-950 font-semibold'
                          : 'text-gray-500 font-medium group-hover:text-industrial-950'
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
