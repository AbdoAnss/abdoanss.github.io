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
      <article className="mt-12 space-y-6 text-base leading-relaxed">
        <p className="font-mono text-sm text-primary">{project.tags.join(' · ')}</p>
        <h1 className="text-4xl leading-tight font-semibold tracking-tight text-foreground sm:text-5xl">
          {project.name}
        </h1>
        <p className="text-lg">{content.description}</p>
        <h2 className="border-t pt-8 text-2xl font-semibold tracking-tight text-foreground">
          {dict.how}
        </h2>
        {content.details?.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <a className={buttonVariants() + ' h-10 rounded-lg'} href={project.repository}>
          <FiGithub />
          {dict.source}
        </a>
      </article>
    </Container>
  )
}
