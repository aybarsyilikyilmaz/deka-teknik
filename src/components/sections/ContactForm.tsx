'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Mail,
  RotateCcw,
} from 'lucide-react'
import { getCompanyInfo, getFireSystems } from '@/data/dekaData'

interface SubmittedRecord {
  refCode: string
  name: string
  company: string
  email: string
  phone: string
  requestType: string
  system: string
  areaInfo: string
  message: string
}

export default function ContactForm() {
  const locale = useLocale()
  const t = useTranslations('contact')
  const searchParams = useSearchParams()

  const companyInfo = getCompanyInfo(locale)
  const fireSystems = getFireSystems(locale)

  const requestTypes = [
    { key: 'install', label: t('rtInstall') },
    { key: 'risk', label: t('rtRisk') },
    { key: 'bakim', label: t('rtMaint') },
    { key: 'refill', label: t('rtRefill') },
  ]

  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [requestType, setRequestType] = useState(requestTypes[0].label)
  const [system, setSystem] = useState('')
  const [areaInfo, setAreaInfo] = useState('')
  const [message, setMessage] = useState('')

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null)

  useEffect(() => {
    const sysParam = searchParams.get('system')
    const typeParam = searchParams.get('type')
    if (sysParam) {
      const matched = fireSystems.find((s) => s.id === sysParam)
      if (matched) setSystem(matched.title)
    }
    if (typeParam === 'bakim') {
      setRequestType(t('rtMaint'))
    } else if (typeParam === 'risk') {
      setRequestType(t('rtRisk'))
    } else {
      setRequestType(t('rtInstall'))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, locale])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    if (name.trim().length < 2) {
      setError(t('errName'))
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t('errEmail'))
      return
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError(t('errPhone'))
      return
    }
    if (message.trim().length < 10) {
      setError(t('errMessage'))
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          name,
          company,
          email,
          phone,
          requestType,
          system,
          areaInfo,
          message,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        setError(data.error || t('errGeneric'))
        setIsLoading(false)
        return
      }
      setSubmitted(data.record as SubmittedRecord)
    } catch {
      setError(t('errNetwork'))
    } finally {
      setIsLoading(false)
    }
  }

  function handleReset() {
    setSubmitted(null)
    setError(null)
    setName('')
    setCompany('')
    setEmail('')
    setPhone('')
    setSystem('')
    setAreaInfo('')
    setMessage('')
  }

  if (submitted) {
    const summaryLines = [
      `${t('refBadge')}: ${submitted.refCode}`,
      `${t('name')}: ${submitted.name}`,
      submitted.company ? `${t('company')}: ${submitted.company}` : null,
      `${t('phone')}: ${submitted.phone}`,
      `${t('email')}: ${submitted.email}`,
      `${t('sumType')}: ${submitted.requestType}`,
      `${t('sumSystem')}: ${submitted.system}`,
      submitted.areaInfo && submitted.areaInfo !== '-'
        ? `${t('sumArea')}: ${submitted.areaInfo}`
        : null,
      `${t('sumDetails')}: ${submitted.message}`,
    ]
      .filter(Boolean)
      .join('\n')

    const whatsappHref = `https://wa.me/905336582401?text=${encodeURIComponent(
      `${t('waIntro')}\n\n${summaryLines}`
    )}`

    const mailtoHref = `mailto:${companyInfo.email}?subject=${encodeURIComponent(
      `[${submitted.refCode}] ${t('mailSubjectPrefix')} — ${submitted.company || submitted.name}`
    )}&body=${encodeURIComponent(summaryLines)}`

    return (
      <div className="bg-white rounded-2xl border border-[#ececec] p-7 md:p-9 shadow-sm">
        <div className="flex items-start gap-4 pb-6 border-b border-[#ececec]">
          <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 border border-green-200 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-green-700 bg-green-50 border border-green-200 px-2.5 py-0.5 rounded-full mb-1.5">
              {t('refBadge')}: {submitted.refCode}
            </span>
            <h3 className="text-xl font-bold font-display text-industrial-950">
              {t('successTitle')}
            </h3>
            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              {t('successDesc')}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 py-5 text-sm border-b border-[#ececec]">
          <div>
            <dt className="text-xs font-semibold text-gray-400 uppercase">{t('sumNameCompany')}</dt>
            <dd className="text-industrial-950 font-medium mt-0.5">
              {submitted.name} {submitted.company ? `— ${submitted.company}` : ''}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-gray-400 uppercase">{t('sumContact')}</dt>
            <dd className="text-industrial-950 font-medium mt-0.5">
              {submitted.phone} &bull; {submitted.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-gray-400 uppercase">{t('sumType')}</dt>
            <dd className="text-industrial-950 font-medium mt-0.5">{submitted.requestType}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-gray-400 uppercase">{t('sumSystem')}</dt>
            <dd className="text-industrial-950 font-medium mt-0.5">{submitted.system}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3 pt-6">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb855] text-white text-sm font-semibold px-5 py-3 rounded-full shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t('whatsappBtn')}</span>
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 bg-industrial-950 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-3 rounded-full shadow-sm transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{t('emailAppBtn')}</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-industrial-950 px-4 py-3 rounded-full border border-gray-200 hover:border-gray-300 transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t('newRequestBtn')}</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[14px] border border-[#ececec] p-6 sm:p-8 space-y-5"
    >
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700"
        >
          <AlertCircle className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('name')} <span className="text-brand-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            placeholder={t('namePlaceholder')}
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('company')}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            placeholder={t('companyPlaceholder')}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('email')} <span className="text-brand-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            placeholder={t('emailPlaceholder')}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('phone')} <span className="text-brand-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
            placeholder={t('phonePlaceholder')}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="requestType" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('requestType')} <span className="text-brand-600">*</span>
          </label>
          <select
            id="requestType"
            name="requestType"
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition bg-white"
          >
            {requestTypes.map((rt) => (
              <option key={rt.key} value={rt.label}>
                {rt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="system" className="block text-sm font-semibold text-industrial-900 mb-1.5">
            {t('system')}
          </label>
          <select
            id="system"
            name="system"
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition bg-white"
          >
            <option value="">{t('systemPlaceholder')}</option>
            {fireSystems.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="areaInfo" className="block text-sm font-semibold text-industrial-900 mb-1.5">
          {t('areaLabel')}
        </label>
        <input
          id="areaInfo"
          name="areaInfo"
          type="text"
          value={areaInfo}
          onChange={(e) => setAreaInfo(e.target.value)}
          className="w-full min-h-[44px] px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
          placeholder={t('areaPlaceholder')}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-industrial-900 mb-1.5">
          {t('message')} <span className="text-brand-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition resize-none"
          placeholder={t('messagePlaceholder')}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3.5 px-6 rounded-full shadow-md transition-colors disabled:opacity-70"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{t('sending')}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{t('send')}</span>
          </>
        )}
      </button>
    </form>
  )
}
