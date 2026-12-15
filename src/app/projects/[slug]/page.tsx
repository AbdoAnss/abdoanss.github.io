import { caseStudies, ProjectPage, projectMetadata } from '@/components/pages/ProjectPage'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return caseStudies.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug, 'en')
}

export default async function Page({ params }: Props) {
  return <ProjectPage slug={(await params).slug} locale="en" />
}
