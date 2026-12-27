import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowUpRight, FiCode, FiGithub } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import projects from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { Technology } from './home/Technology'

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
    <Container lang={locale}>
      <Link className="text-action" href={getLocalizedPath('/', locale) + '#projects'}>
        <FiArrowLeft aria-hidden />
        {dict.title}
      </Link>
      <article className="mt-7 max-w-[68ch] space-y-7">
        <header>
          <div className="flex items-center gap-3 sm:gap-4">
            <Image src={`/art/${project.id}.webp`} width={52} height={52} alt="" className="size-11 shrink-0 sm:size-13" />
            <PageTitle className="pt-1">{project.name}</PageTitle>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {project.tags.map((tag) => (
              <li key={tag}><Technology name={tag} /></li>
            ))}
          </ul>
          <p className="mt-5 border-t pt-6 text-[1.0625rem] leading-relaxed text-pretty text-foreground">
            {content.description}
          </p>
        </header>
        {content.details?.map(({ title, body }) => (
          <section key={title}>
            <h2 className="font-display text-2xl font-medium tracking-tight text-pretty text-foreground">{title}</h2>
            <p className="mt-1.5 leading-relaxed text-pretty">{body}</p>
          </section>
        ))}
        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-foreground">
          <a className="text-action" href={project.repository}>
            <FiGithub aria-hidden />
            {dict.source}
            <FiArrowUpRight aria-hidden />
          </a>
          {project.source && (
            <a className="text-action font-mono text-xs" href={`${project.repository}/blob/${project.source}`}>
              <FiCode aria-hidden />
              {project.source.split('/').pop()}
              <FiArrowUpRight aria-hidden />
            </a>
          )}
        </footer>
      </article>
    </Container>
  )
}
