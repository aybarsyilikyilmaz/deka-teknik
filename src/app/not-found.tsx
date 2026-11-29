import './globals.css'

// Global fallback for paths that never reach the [locale] tree.
// It renders its own <html> and <body> because the root layout does not.
// Localized 404s are handled by src/app/[locale]/not-found.tsx.

export default function GlobalNotFound() {
  return (
    <html lang="tr">
      <body className="font-sans antialiased bg-white text-gray-900">
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-600 bg-brand-50 border border-brand-200 px-3.5 py-1.5 rounded-full mb-4">
              HATA 404
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-industrial-950 tracking-tight leading-tight">
              Aradığınız Sayfa Bulunamadı
            </h1>
            <p className="text-base text-gray-600 leading-relaxed mt-4 mb-8">
              Bağlantı taşınmış veya kaldırılmış olabilir.
            </p>
            <a
              href="/"
              className="min-h-[48px] inline-flex items-center justify-center bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md transition-colors"
            >
              Ana Sayfaya Dön
            </a>
          </div>
        </div>
      </body>
    </html>
  )
}
