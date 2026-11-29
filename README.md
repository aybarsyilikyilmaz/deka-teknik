# Deka Teknik — Next.js 14 SEO Website (Yangın Sistemleri)

Modern, SEO-optimized kurumsal website. Next.js 14 App Router + TypeScript + Tailwind CSS + next-intl (TR/EN).

## 🚀 Hızlı Başlangıç

```bash
# Bağımlılıkları kur
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini aç.

## 🛠️ Tech Stack

| Teknoloji | Kullanım |
|-----------|----------|
| Next.js 14 | App Router, SSR/SSG |
| TypeScript | Tip güvenliği |
| Tailwind CSS | Styling |
| next-intl | TR/EN i18n routing |
| Framer Motion | Animasyonlar |
| Lucide React | İkonlar |

## 📁 Proje Yapısı

```
deka-teknik/
├── src/
│   ├── app/
│   │   ├── [locale]/          # i18n route grubu
│   │   │   ├── layout.tsx     # Locale layout (Header/Footer)
│   │   │   ├── page.tsx       # Anasayfa
│   │   │   ├── hakkimizda/    # Hakkımızda sayfası
│   │   │   ├── hizmetler/     # Hizmetler sayfası
│   │   │   ├── iletisim/      # İletişim sayfası
│   │   │   └── blog/          # Blog sayfası
│   │   ├── layout.tsx         # Root layout
│   │   ├── sitemap.ts         # Otomatik XML sitemap
│   │   └── robots.ts          # robots.txt
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx     # Navigasyon başlığı
│   │   │   └── Footer.tsx     # Alt bilgi
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── StatsSection.tsx
│   │       ├── ServicesSection.tsx
│   │       ├── AboutSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── CTASection.tsx
│   │       └── ContactForm.tsx
│   ├── i18n/
│   │   ├── request.ts         # next-intl config
│   │   └── routing.ts         # Locale routing + navigation
│   └── types/
├── messages/
│   ├── tr.json                # Türkçe içerik
│   └── en.json                # İngilizce içerik
├── public/
│   ├── manifest.json          # PWA manifest
│   └── images/
├── middleware.ts              # i18n middleware
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🌐 SEO Özellikleri

- ✅ **Otomatik Sitemap** — `/sitemap.xml` (hreflang destekli)
- ✅ **robots.txt** — `/robots.txt`
- ✅ **Open Graph & Twitter Cards** — Sosyal medya paylaşım
- ✅ **JSON-LD Structured Data** — Organization + LocalBusiness
- ✅ **hreflang** — TR/EN dil alternatifleri
- ✅ **Canonical URLs** — Çift içerik önleme
- ✅ **Meta Title/Description** — Sayfa bazında
- ✅ **Core Web Vitals** — Font display swap, image optimization
- ✅ **PWA** — Web app manifest
- ✅ **Security Headers** — X-Frame-Options, CSP vb.

## 🌍 i18n (Çok Dil)

| URL | Dil |
|-----|-----|
| `dekateknik.com/` | Türkçe (varsayılan) |
| `dekateknik.com/en/` | English |

## 📦 Deploy (Vercel)

```bash
# Vercel CLI ile deploy
npx vercel --prod
```

Ya da GitHub reposunu Vercel'e bağlayın — otomatik CI/CD.

## 🎨 Renk Sistemi

| Token | Hex | Kullanım |
|-------|-----|----------|
| `brand-600` | #4f56e5 | Ana marka rengi |
| `accent-500` | #f97316 | Vurgu/CTA |

## 📝 İçerik Güncelleme

Tüm metinler `messages/tr.json` ve `messages/en.json` dosyalarında. Kod değiştirmeden içerik güncelleyebilirsiniz.

## 🔍 Google Search Console

1. `next.config.js` içindeki `google: 'your-google-verification-code'` alanını güncelleyin
2. Google Search Console'a `sitemap.xml` ekleyin
