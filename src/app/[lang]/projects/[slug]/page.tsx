import { notFound } from 'next/navigation'
import { caseStudies, ProjectPage, projectMetadata } from '@/components/pages/ProjectPage'

type Props = { params: Promise<{ slug: string; lang: string }> }

export function generateStaticParams() {
  return ['fr', 'de'].flatMap((lang) => caseStudies.map(({ id }) => ({ lang, slug: id })))
}

function locale(lang: string) {
  if (lang === 'fr' || lang === 'de') return lang
  notFound()
}

export async function generateMetadata({ params }: Props) {
  const { slug, lang } = await params
  return projectMetadata(slug, locale(lang))
}

export default async function Page({ params }: Props) {
  const { slug, lang } = await params
  return <ProjectPage slug={slug} locale={locale(lang)} />
}
