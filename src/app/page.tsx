import { Home } from '@/components/pages/home/Home'
import links from '@/data/links.json'
import siteMetadata from '@/data/metadata.json'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

const siteUrl = 'https://abdoanss.github.io'

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: siteMetadata.name,
    identifier: siteUrl,
    description: siteMetadata.description,
    url: siteUrl,
    homeLocation: {
      '@type': 'Place',
      name: 'Paris, France',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Paris',
        addressCountry: 'FR',
      },
    },
    sameAs: [
      links.social.github,
      links.social.linkedin,
    ],
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

      <Home />
    </>
  )
}
