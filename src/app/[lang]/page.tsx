import { Home } from '@/components/pages/home/Home'
import { notFound } from 'next/navigation'
import { type Locale, getDictionary } from '@/lib/i18n'
import type { Metadata } from 'next'

interface LangPageProps {
  params: Promise<{
    lang: string
  }>
}

export async function generateStaticParams() {
  return [
    { lang: 'fr' },
    { lang: 'de' },
  ]
}

export async function generateMetadata({ params }: LangPageProps): Promise<Metadata> {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') {
    return {}
  }
  const dict = getDictionary(lang as Locale)

  return {
    title: { absolute: `${dict.hero.name} — ${dict.hero.location}` },
    description: `${dict.hero.role} ${dict.hero.intro}`,
    alternates: {
      canonical: `/${lang}`,
    },
  }
}

export default async function LocalizedHomePage({ params }: LangPageProps) {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') {
    notFound()
  }
  const locale = lang as Locale

  return <Home locale={locale} />
}
