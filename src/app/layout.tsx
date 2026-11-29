import type { Metadata } from 'next'

// Pass-through only. The <html> and <body> tags live in
// src/app/[locale]/layout.tsx, which gets the locale from its route param.
// Rendering them here would force a request-header read and turn every
// page into a dynamic route.

export const metadata: Metadata = {
  metadataBase: new URL('https://dekateknik.com'),
  title: 'DEKA Teknik',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
