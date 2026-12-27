import { notFound } from 'next/navigation'
import { LabPage, labMetadata } from '@/components/pages/LabPage'

type Props = { params: Promise<{ lang: string }> }

export function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'de' }]
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') notFound()
  return labMetadata(lang)
}

export default async function LocalizedLab({ params }: Props) {
  const { lang } = await params
  if (lang !== 'fr' && lang !== 'de') notFound()
  return <LabPage locale={lang} />
}
