import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

interface QuotePayload {
  locale?: string
  name?: string
  company?: string
  email?: string
  phone?: string
  requestType?: string
  system?: string
  areaInfo?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const API_MESSAGES = {
  tr: {
    name: 'Lütfen ad ve soyadınızı girin.',
    email: 'Lütfen geçerli bir e-posta adresi girin.',
    phone: 'Lütfen geçerli bir telefon numarası girin.',
    message: 'Lütfen proje veya tesis detaylarını kısaca belirtin (en az 10 karakter).',
    defaultType: 'Genel Keşif & Teklif',
    unspecified: 'Belirtilmedi',
    serverError: 'İstek işlenirken bir hata oluştu. Lütfen tekrar deneyin.',
  },
  en: {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    message: 'Please briefly describe your facility or project details (at least 10 characters).',
    defaultType: 'General Survey & Quote',
    unspecified: 'Not specified',
    serverError: 'An error occurred while processing your request. Please try again.',
  },
  de: {
    name: 'Bitte geben Sie Ihren Vor- und Nachnamen ein.',
    email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    phone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
    message: 'Bitte beschreiben Sie kurz Ihr Projekt bzw. Ihre Anlage (mind. 10 Zeichen).',
    defaultType: 'Allgemeine Angebotsanfrage',
    unspecified: 'Nicht angegeben',
    serverError: 'Bei der Verarbeitung Ihrer Anfrage ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.',
  },
} as const

export async function POST(request: Request) {
  let loc: 'tr' | 'en' | 'de' = 'tr'
  try {
    const body = (await request.json()) as QuotePayload
    if (body.locale === 'en' || body.locale === 'de') {
      loc = body.locale
    }
    const m = API_MESSAGES[loc]

    const name = (body.name || '').trim()
    const company = (body.company || '').trim()
    const email = (body.email || '').trim()
    const phone = (body.phone || '').trim()
    const requestType = (body.requestType || '').trim()
    const system = (body.system || '').trim()
    const areaInfo = (body.areaInfo || '').trim()
    const message = (body.message || '').trim()

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: m.name }, { status: 400 })
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: m.email }, { status: 400 })
    }

    if (phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ ok: false, error: m.phone }, { status: 400 })
    }

    if (message.length < 10) {
      return NextResponse.json({ ok: false, error: m.message }, { status: 400 })
    }

    const refCode = `DK-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`

    const record = {
      refCode,
      locale: loc,
      createdAt: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      requestType: requestType || m.defaultType,
      system: system || m.unspecified,
      areaInfo: areaInfo || '-',
      message,
    }

    try {
      const dataDir = path.join(process.cwd(), 'data')
      await fs.mkdir(dataDir, { recursive: true })
      const filePath = path.join(dataDir, 'quote-requests.json')
      let existing: unknown[] = []
      try {
        const raw = await fs.readFile(filePath, 'utf8')
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) existing = parsed
      } catch {
        existing = []
      }
      existing.unshift(record)
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf8')
    } catch {
      // Salt okunur serverless ortamlarda dosya yazımı başarısız olsa da yanıt döner
    }

    return NextResponse.json({
      ok: true,
      refCode,
      record,
    })
  } catch {
    return NextResponse.json(
      { ok: false, error: API_MESSAGES[loc].serverError },
      { status: 400 }
    )
  }
}
