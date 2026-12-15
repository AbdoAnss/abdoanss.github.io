import type { Metadata } from 'next'
import { FplPortfolio } from '@/components/pages/fpl/FplPortfolio'
import { fplContent } from '@/components/pages/fpl/content'

export const metadata: Metadata = {
  title: fplContent.en.title,
  description: fplContent.en.description,
  alternates: {
    canonical: '/projects/fpl-data-platform',
    languages: { en: '/projects/fpl-data-platform', fr: '/fr/projects/fpl-data-platform', de: '/de/projects/fpl-data-platform' },
  },
}

export default function FplProjectPage() {
  return <FplPortfolio />
}
