import React from 'react'
import { preconnect, prefetchDNS } from 'react-dom'
import type { Metadata, Viewport } from 'next'
import { Manrope, Rubik } from 'next/font/google'
import Script from 'next/script'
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

const YA_METRIKA_ID = 105719382

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Илгизар Мухамадиев — AI Automation & Integration Engineer, Системный аналитик, AI PM',
  description:
    'Портфолио AI Automation & Integration Engineer и системного аналитика: AI-assisted engineering, RAG-контуры, мультиагентные системы, API/CRM-интеграции, PostgreSQL/Supabase и автотестирование.',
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
    title: 'Илгизар Мухамадиев — AI Automation & Integration Engineer',
    description:
      'Коммерческие кейсы и инженерный подход на роли AI Automation & Integration Engineer, Системного/Бизнес-аналитика и AI PM.',
    images: [
      {
        url: '/ilgizar-hero.jpg',
        width: 980,
        height: 1280,
        alt: 'Илгизар Мухамадиев — портфолио для работодателей',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Илгизар Мухамадиев — AI Automation & Integration Engineer',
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
  preconnect('https://mc.yandex.ru')
  prefetchDNS('https://mc.yandex.ru')
  preconnect('https://mc.yandex.com')
  prefetchDNS('https://mc.yandex.com')

  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${displayFont.variable}`} suppressHydrationWarning>
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a);
            })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=${YA_METRIKA_ID}', 'ym');

            ym(${YA_METRIKA_ID}, 'init', {
              ssr: true,
              alt: true,
              webvisor: true,
              clickmap: true,
              ecommerce: 'dataLayer',
              referrer: document.referrer,
              url: location.href,
              accurateTrackBounce: true,
              trackLinks: true
            });
          `}
        </Script>
        {children}
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://mc.yandex.ru/watch/${YA_METRIKA_ID}`}
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </div>
        </noscript>
      </body>
    </html>
  )
}
