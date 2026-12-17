import React from 'react'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope, Rubik } from 'next/font/google'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, TELEGRAM_URL } from '@/lib/site'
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
  title:
    'Мухамадиев Илгизар Булатович (Илгизар Мухамадиев) | Инженер AI-автоматизации, Системный аналитик, AI PM',
  description:
    'Официальное портфолио: Мухамадиев Илгизар Булатович — инженер AI-автоматизации и системный аналитик. RAG-контуры, мультиагентные системы, API и CRM-интеграции, PostgreSQL/Supabase, автотесты.',
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}/portfolio/`,
  },
  // verification: { yandex: 'КОД_ИЗ_ЯНДЕКС_ВЕБМАСТЕРА' },
  openGraph: {
    type: 'profile',
    locale: 'ru_RU',
    url: `${SITE_URL}/portfolio/`,
    siteName: SITE_NAME,
    title: 'Мухамадиев Илгизар Булатович | Инженер AI-автоматизации и интеграций',
    description:
      'Коммерческие кейсы и инженерный подход на роли инженера AI-автоматизации, системного/бизнес-аналитика и AI PM.',
    images: [
      {
        url: '/ilgizar-hero.jpg',
        width: 980,
        height: 1280,
        alt: 'Мухамадиев Илгизар Булатович — инженер AI-автоматизации и системный аналитик',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Мухамадиев Илгизар Булатович | Инженер AI-автоматизации и интеграций',
    description:
      'Коммерческие кейсы и инженерный подход на роли инженера AI-автоматизации, системного/бизнес-аналитика и AI PM.',
    images: ['/ilgizar-hero.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.png?v=3', type: 'image/png', sizes: '64x64' }],
    shortcut: '/favicon.png?v=3',
    apple: [{ url: '/apple-touch-icon.png?v=3', sizes: '180x180', type: 'image/png' }],
  },
}

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Мухамадиев Илгизар Булатович',
  alternateName: ['Илгизар Мухамадиев', 'Ilgizar Mukhamadiev'],
  url: `${SITE_URL}/portfolio/`,
  image: `${SITE_URL}/ilgizar-portfolio-photo.webp`,
  jobTitle: 'Инженер AI-автоматизации и интеграций, Системный аналитик, AI PM',
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Набережные Челны',
    addressRegion: 'Республика Татарстан',
    addressCountry: 'RU',
  },
  sameAs: ['https://tenchat.ru/ilgizarchik', TELEGRAM_URL],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  )
}
