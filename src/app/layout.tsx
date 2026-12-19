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
  referrer: 'strict-origin-when-cross-origin',
  metadataBase: new URL(SITE_URL),
  title:
    'Илгизар Мухамадиев | AI-интегратор и разработчик',
  description:
    'Портфолио Илгизара Мухамадиева. Как я автоматизировал работу редакции от парсинга новостей до создания статей и публикации, запись в клинику и приём заявок в CRM.',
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
    title: 'Илгизар Мухамадиев | AI-интегратор и разработчик',
    description:
      'Портфолио Илгизара Мухамадиева. Как я автоматизировал работу редакции от парсинга новостей до создания статей и публикации, запись в клинику и приём заявок в CRM.',
    images: [
      {
        url: '/ilgizar-hero.jpg',
        width: 980,
        height: 1280,
        alt: 'Илгизар Мухамадиев | AI-интегратор и разработчик',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Илгизар Мухамадиев | AI-интегратор и разработчик',
    description:
      'Портфолио Илгизара Мухамадиева. Как я автоматизировал работу редакции от парсинга новостей до создания статей и публикации, запись в клинику и приём заявок в CRM.',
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
    'AI-интегратор и разработчик',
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
      <head>
        <meta httpEquiv="Content-Security-Policy" content="base-uri 'none'; object-src 'none'; form-action 'self'; upgrade-insecure-requests" />
      </head>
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
