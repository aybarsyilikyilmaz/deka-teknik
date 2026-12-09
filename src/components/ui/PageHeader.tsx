import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  titleHighlight?: string
  subtitle?: string
  children?: ReactNode
}

export default function PageHeader({
  eyebrow,
  title,
  titleHighlight,
  subtitle,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-industrial-50/80 via-white to-white pt-16 pb-10 md:pt-24 md:pb-12">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 mb-3.5">
            <span className="w-5 h-[2px] bg-brand-600 rounded-full" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold text-brand-600 uppercase tracking-[0.18em]">
              {eyebrow}
            </span>
            <span className="w-5 h-[2px] bg-brand-600 rounded-full" aria-hidden="true" />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-display text-industrial-950 tracking-[-0.03em] leading-[1.12]">
            {title}
            {titleHighlight ? (
              <>
                {' '}
                <span className="text-brand-600">{titleHighlight}</span>
              </>
            ) : null}
          </h1>

          {subtitle ? (
            <p className="text-base md:text-[17px] text-gray-600 max-w-2xl mx-auto leading-relaxed mt-4">
              {subtitle}
            </p>
          ) : null}

          {children ? <div className="mt-7 w-full flex justify-center">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}
