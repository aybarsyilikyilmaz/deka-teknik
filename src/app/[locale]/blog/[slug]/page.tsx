import type { Metadata } from 'next'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { preload } from 'react-dom'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { BLOG_POSTS, getBlogPostBySlug, getBlogPosts } from '@/data/blogData'
import { getCompanyInfo, normalizeLocale } from '@/data/dekaData'
import CTASection from '@/components/sections/CTASection'
import { buildBreadcrumbSchema, buildPageMetadata, ROUTE_PATHS } from '@/lib/seo'

type Props = {
  params: { locale: string; slug: string }
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'blogSection' })
  const post = getBlogPostBySlug(params.slug, params.locale)
  if (!post) {
    return { title: t('notFound') }
  }

  return buildPageMetadata({
    locale: params.locale,
    route: {
      tr: `/blog/${params.slug}`,
      en: `/en/blog/${params.slug}`,
      de: `/de/blog/${params.slug}`,
    },
    title: post.metaTitle,
    description: post.metaDesc,
    image: post.image,
  })
}

export default async function BlogDetailPage({ params }: Props) {
  unstable_setRequestLocale(params.locale)
  const loc = normalizeLocale(params.locale)
  const t = await getTranslations({ locale: params.locale, namespace: 'blogSection' })
  const post = getBlogPostBySlug(params.slug, params.locale)

  if (!post) {
    notFound()
  }

  preload(post.image, { as: 'image', fetchPriority: 'high' })

  const companyInfo = getCompanyInfo(params.locale)
  const breadcrumbSchema = buildBreadcrumbSchema(loc, [
    { name: t('breadcrumb'), path: ROUTE_PATHS.blog[loc] },
    { name: post.title, path: `${ROUTE_PATHS.blog[loc]}/${params.slug}` },
  ])
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${companyInfo.domain}${post.image}`,
    datePublished: post.publishedAt,
    inLanguage: params.locale,
    author: {
      '@type': 'Organization',
      name: companyInfo.fullName,
    },
    publisher: {
      '@type': 'Organization',
      name: companyInfo.shortName,
      url: companyInfo.domain,
    },
  }

  const otherPosts = getBlogPosts(params.locale).filter((item) => item.slug !== post.slug)

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
      {/* Üst Tam Genişlik Kapak Görseli */}
      <section className="relative h-[360px] sm:h-[440px] lg:h-[520px] bg-industrial-950 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          unoptimized
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-black/25"
          aria-hidden="true"
        />
        <div className="relative z-10 container-custom h-full flex flex-col justify-between pt-28 pb-8">
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-white bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('backToBlog')}</span>
            </Link>
          </div>
        </div>
      </section>

      <article className="bg-white py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Başlık ve Meta Bilgileri */}
            <header className="mb-10 pb-8 border-b border-gray-200/80">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="inline-flex items-center bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                  <Calendar className="w-4 h-4 text-brand-600" aria-hidden="true" />
                  {post.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                  <Clock className="w-4 h-4 text-brand-600" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold font-display text-industrial-950 leading-[1.15] tracking-tight">
                {post.title}
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed mt-5">
                {post.excerpt}
              </p>
            </header>

            {/* Öne Çıkan Teknik Noktalar */}
            <div className="bg-industrial-50 border-l-4 border-brand-600 rounded-r-2xl p-6 md:p-7 mb-12">
              <h2 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">
                {t('keyTakeaways')}
              </h2>
              <ul className="space-y-3">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm md:text-base text-industrial-900 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Makale Bölümleri */}
            <div className="space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold font-display text-industrial-950 mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-gray-700 leading-relaxed text-base md:text-[17px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Diğer Teknik Makaleler */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <h2 className="text-xl font-bold font-display text-industrial-950 mb-6">
                {t('otherArticles')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {otherPosts.map((other) => (
                  <Link
                    key={other.slug}
                    href={{ pathname: '/blog/[slug]', params: { slug: other.slug } }}
                    className="group p-6 rounded-2xl bg-industrial-50 border border-gray-200/90 hover:bg-white hover:border-brand-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-600 mb-2">
                        {other.category}
                      </span>
                      <h3 className="text-base font-bold text-industrial-950 group-hover:text-brand-600 leading-snug transition-colors mb-4">
                        {other.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-industrial-800 group-hover:text-brand-600 transition-colors">
                      <span>{t('readArticle')}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      <CTASection />
    </div>
  )
}
