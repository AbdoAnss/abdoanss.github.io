import { PageTitle } from '@/components/layout/PageTitle'
import { SectionHeaderTitle } from '@/components/layout/SectionHeader'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { FiArrowLeft, FiGithub } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/Button'
import projects from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'

export const caseStudies = projects.filter((p) => p.repository)

function getProject(slug: string) {
  return caseStudies.find((p) => p.id === slug) ?? notFound()
}

export function projectMetadata(slug: string, locale: Locale) {
  const project = getProject(slug)
  return {
    title: project.name,
    description: project.locales[locale].description,
    alternates: { canonical: getLocalizedPath(project.link, locale) },
  }
}

export function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const project = getProject(slug)
  const content = project.locales[locale]
  const dict = getDictionary(locale).projects
  return (
    <Container>
      <Link
        className="inline-flex items-center gap-2 hover:text-primary"
        href={getLocalizedPath('/', locale) + '#projects'}
      >
        <FiArrowLeft />
        {dict.title}
      </Link>
      <article className="mt-8 space-y-4 text-base leading-relaxed">
        <p className="font-mono text-xs">{project.tags.join(' · ')}</p>
        <PageTitle>
          {project.name}
        </PageTitle>
        <p className="text-foreground">{content.description}</p>
        <SectionHeaderTitle className="border-t pt-6">
          {dict.how}
        </SectionHeaderTitle>
        {content.details?.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <a className={buttonVariants()} href={project.repository}>
          <FiGithub />
          {dict.source}
        </a>
      </article>
    </Container>
  )
}
