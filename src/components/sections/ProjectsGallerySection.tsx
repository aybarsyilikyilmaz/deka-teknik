import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { getProjectGallery } from '@/data/dekaData'

interface ProjectsGallerySectionProps {
  hideHeader?: boolean
}

export default async function ProjectsGallerySection({
  hideHeader = false,
}: ProjectsGallerySectionProps) {
  const locale = await getLocale()
  const t = await getTranslations('projectsSection')
  const gallery = getProjectGallery(locale)

  return (
    <section
      id="projeler"
      className={hideHeader ? 'py-14 md:py-20 bg-industrial-50' : 'py-20 md:py-28 bg-white'}
      aria-labelledby={hideHeader ? undefined : 'projects-title'}
    >
      <div className="container-custom">
        {!hideHeader && (
          <div className="max-w-2xl mb-12 md:mb-14">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
              <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">
                {t('eyebrow')}
              </span>
            </div>
            <h2
              id="projects-title"
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display text-industrial-950 leading-[1.12] tracking-tight"
            >
              {t('titlePrefix')}{' '}
              <span className="text-brand-600">{t('titleHighlight')}</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 mt-4">
              {t('subtitle')}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item, index) => (
            <article
              key={item.id}
              className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-industrial-900 overflow-hidden border-b border-gray-200/80">
                <Image
                  src={`/images/projects/${item.slotName}.webp`}
                  alt={item.title}
                  fill
                  unoptimized
                  priority={hideHeader && index < 3}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70"
                  aria-hidden="true"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center bg-industrial-950/80 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-white/15">
                  {item.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col min-w-0">
                <h3 className="text-base font-bold text-industrial-950 leading-snug mb-2 break-words group-hover:text-brand-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
