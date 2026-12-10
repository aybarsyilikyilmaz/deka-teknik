import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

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
    defaultType: 'Genel Teklif Talebi',
    unspecified: 'Belirtilmedi',
    serverError: 'İstek işlenirken bir hata oluştu. Lütfen tekrar deneyin.',
  },
  en: {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    message: 'Please briefly describe your facility or project details (at least 10 characters).',
    defaultType: 'General Quote Request',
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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendNotificationEmail(record: {
  refCode: string
  locale: 'tr' | 'en' | 'de'
  createdAt: string
  name: string
  company: string
  email: string
  phone: string
  requestType: string
  system: string
  areaInfo: string
  message: string
}): Promise<boolean> {
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  if (!user || !pass) {
    return false
  }

  const host = process.env.SMTP_HOST?.trim() || 'srv14.aysima.net'
  const port = Number(process.env.SMTP_PORT || '465')
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === 'true'
    : port === 465
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || user

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  })

  const companyLabel = record.company ? `${record.name} — ${record.company}` : record.name
  const subject = `[${record.refCode}] Yeni Web Teklif Talebi — ${companyLabel}`

  const text = [
    `DEKA Teknik — Yeni Web Teklif Talebi`,
    `Talep No: ${record.refCode}`,
    `Tarih: ${record.createdAt}`,
    `Dil: ${record.locale.toUpperCase()}`,
    ``,
    `Ad Soyad: ${record.name}`,
    `Firma: ${record.company || '-'}`,
    `E-posta: ${record.email}`,
    `Telefon: ${record.phone}`,
    `Talep Türü: ${record.requestType}`,
    `Sistem Grubu: ${record.system}`,
    `Alan / Hacim: ${record.areaInfo}`,
    ``,
    `Mesaj:`,
    record.message,
  ].join('\n')

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; max-width: 620px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #111318; color: #ffffff; padding: 20px 24px;">
        <div style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #f87171; font-weight: 600;">DEKA TEKNİK • WEB TEKLİF TALEBİ</div>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">Talep No: ${escapeHtml(record.refCode)}</h2>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 140px;">Ad Soyad</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(record.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Firma</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(record.company || '-')}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Telefon</td><td style="padding: 8px 0;"><a href="tel:${escapeHtml(record.phone)}" style="color: #dc2626; text-decoration: none; font-weight: 600;">${escapeHtml(record.phone)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">E-posta</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(record.email)}" style="color: #dc2626; text-decoration: none; font-weight: 600;">${escapeHtml(record.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Talep Türü</td><td style="padding: 8px 0;">${escapeHtml(record.requestType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Sistem Grubu</td><td style="padding: 8px 0;">${escapeHtml(record.system)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Alan / Hacim</td><td style="padding: 8px 0;">${escapeHtml(record.areaInfo)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Site Dili</td><td style="padding: 8px 0;">${escapeHtml(record.locale.toUpperCase())}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 16px; background: #f9fafb; border-left: 3px solid #dc2626; border-radius: 6px;">
          <div style="font-size: 12px; font-weight: 600; color: #6b7280; margin-bottom: 6px;">PROJE / MESAJ DETAYI</div>
          <div style="font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(record.message)}</div>
        </div>
      </div>
      <div style="background: #f3f4f6; padding: 12px 24px; font-size: 12px; color: #6b7280;">
        Bu mesaj dekateknik.com iletişim formundan otomatik iletilmiştir. Doğrudan "Yanıtla" diyerek müşteriye cevap verebilirsiniz.
      </div>
    </div>
  `

  await transporter.sendMail({
    from: `"DEKA Teknik Web Formu" <${user}>`,
    to: toEmail,
    replyTo: record.email,
    subject,
    text,
    html,
  })

  return true
}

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

    let mailSent = false
    try {
      mailSent = await sendNotificationEmail(record)
    } catch (err) {
      console.error('[contact/route] SMTP send failed:', err)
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
      mailSent,
      record,
    })
  } catch {
    return NextResponse.json(
      { ok: false, error: API_MESSAGES[loc].serverError },
      { status: 400 }
    )
  }
}
