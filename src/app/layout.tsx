import React from 'react'
import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope, Rubik } from 'next/font/google'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '@/lib/site'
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
    'Мухамадиев Илгизар Булатович (Илгизар Мухамадиев) | AI-интегратор и AI-разработчик (Product Builder)',
  description:
    'Официальное портфолио: Мухамадиев Илгизар Булатович — AI-интегратор и AI-разработчик (AI-first, Product Builder). RAG-контуры, мультиагентные системы, веб-приложения и SaaS, API и CRM-интеграции, PostgreSQL/Supabase, Docker, автотесты.',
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
    title: 'Мухамадиев Илгизар Булатович | AI-интегратор и AI-разработчик (Product Builder)',
    description:
      'Коммерческие кейсы и инженерный подход: AI-интеграция и автоматизация бизнес-процессов, Spec-Driven AI-разработка веб-приложений, SaaS и ИИ-агентов.',
    images: [
      {
        url: '/ilgizar-hero.jpg',
        width: 980,
        height: 1280,
        alt: 'Мухамадиев Илгизар Булатович — AI-интегратор и AI-разработчик (Product Builder)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Мухамадиев Илгизар Булатович | AI-интегратор и AI-разработчик (Product Builder)',
    description:
      'Коммерческие кейсы и инженерный подход: AI-интеграция и автоматизация бизнес-процессов, Spec-Driven AI-разработка веб-приложений, SaaS и ИИ-агентов.',
    images: ['/ilgizar-hero.jpg'],
  },
  icons: {
    icon: [{ url: '/favicon.png?v=4', type: 'image/png', sizes: '64x64' }],
    shortcut: '/favicon.png?v=4',
    apple: [{ url: '/apple-touch-icon.png?v=4', sizes: '180x180', type: 'image/png' }],
  },
}

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Мухамадиев Илгизар Булатович',
  alternateName: ['Илгизар Мухамадиев', 'Ilgizar Mukhamadiev'],
  url: `${SITE_URL}/portfolio/`,
  image: `${SITE_URL}/ilgizar-portfolio-photo.webp`,
  jobTitle:
    'AI-интегратор / Специалист по внедрению ИИ и автоматизации, Вайбкодер / AI-разработчик (Product Builder)',
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Набережные Челны',
    addressRegion: 'Республика Татарстан',
    addressCountry: 'RU',
  },
  sameAs: SOCIAL_PROFILES.map((item) => item.href),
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
