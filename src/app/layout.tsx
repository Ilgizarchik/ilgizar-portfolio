import React from 'react'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope, Rubik } from 'next/font/google'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

const bodyFont = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
})

const displayFont = Rubik({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Илгизар Мухамадиев | AI Automation & Integration Engineer, Системный аналитик, AI PM',
  description:
    'Портфолио AI Automation & Integration Engineer и системного аналитика: AI-assisted engineering, RAG-контуры, мультиагентные системы, API и CRM-интеграции, PostgreSQL/Supabase и автотесты.',
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
  openGraph: {
    type: 'profile',
    locale: 'ru_RU',
    url: `${SITE_URL}/portfolio`,
    siteName: SITE_NAME,
    title: 'Илгизар Мухамадиев | AI Automation & Integration Engineer',
    description:
      'Коммерческие кейсы и инженерный подход на роли AI Automation & Integration Engineer, Системного/Бизнес-аналитика и AI PM.',
    images: [
      {
        url: '/ilgizar-hero.jpg',
        width: 980,
        height: 1280,
        alt: 'Илгизар Мухамадиев: портфолио для работодателей',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Илгизар Мухамадиев | AI Automation & Integration Engineer',
    description:
      'Коммерческие кейсы и инженерный подход на роли AI Automation & Integration Engineer, Системного/Бизнес-аналитика и AI PM.',
    images: ['/ilgizar-hero.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.png?v=3', type: 'image/png', sizes: '64x64' }],
    shortcut: '/favicon.png?v=3',
    apple: [{ url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  )
}
