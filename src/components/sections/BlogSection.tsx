import { getLocale, getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { getBlogPosts } from '@/data/blogData'

interface BlogSectionProps {
  hideHeader?: boolean
}

export default async function BlogSection({ hideHeader = false }: BlogSectionProps) {
  const locale = await getLocale()
  const t = await getTranslations('blogSection')
  const posts = getBlogPosts(locale)

  return (
    <section
      id="blog"
      className="py-20 md:py-28 bg-industrial-50"
      aria-labelledby={hideHeader ? undefined : 'blog-title'}
    >
      <div className="container-custom">
        {!hideHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="w-6 h-0.5 bg-brand-600 rounded-full" aria-hidden="true" />
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">
                  {t('eyebrow')}
                </span>
              </div>
              <h2
                id="blog-title"
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-display text-industrial-950 leading-[1.12] tracking-tight"
              >
                {t('titlePrefix')}{' '}
                <span className="text-brand-600">{t('titleHighlight')}</span>
              </h2>
              <p className="text-base md:text-lg text-gray-600 mt-4">
                {t('subtitle')}
              </p>
            </div>

            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap self-start md:self-auto"
            >
              <span>{t('viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-300 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <Link
                href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }}
                className="relative aspect-[16/9] bg-industrial-900 overflow-hidden block border-b border-gray-200/80"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  unoptimized
                  priority={hideHeader && index < 3}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center bg-industrial-950/80 backdrop-blur-sm text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-white/15">
                  {post.category}
                </span>
              </Link>

              <div className="p-6 flex-1 flex flex-col min-w-0">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                    {post.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-industrial-950 group-hover:text-brand-600 leading-snug mb-3 transition-colors">
                  <Link href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }}>
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>

                <div className="pt-4 border-t border-gray-100">
                  <Link
                    href={{ pathname: '/blog/[slug]', params: { slug: post.slug } }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-industrial-950 group-hover:text-brand-600 transition-colors"
                  >
                    <span>{t('readArticle')}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
