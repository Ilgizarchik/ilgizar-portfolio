import type { Metadata } from 'next'
import { PortfolioView } from '@/components/PortfolioView'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  alternates: {
    canonical: `${SITE_URL}/portfolio/`,
  },
}

export default function PortfolioPage() {
  return <PortfolioView />
}
