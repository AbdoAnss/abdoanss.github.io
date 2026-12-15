import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FplPortfolio } from '@/components/pages/fpl/FplPortfolio'
import { fplContent } from '@/components/pages/fpl/content'

type LocalizedProjectProps = { params: Promise<{ lang: string }> }

export function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'de' }]
}

export async function generateMetadata({ params }: LocalizedProjectProps): Promise<Metadata> {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') notFound()

  return {
    title: fplContent[lang].title,
    description: fplContent[lang].description,
    alternates: { canonical: `/${lang}/projects/fpl-data-platform` },
  }
}

export default async function LocalizedFplProject({ params }: LocalizedProjectProps) {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') notFound()
  return <FplPortfolio locale={lang} />
}
