import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowUpRight, FiCode, FiGithub } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import projects from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { DependencyDemo } from './graph/DependencyDemo'
import { graphContent } from './graph/content'
import { PortfolioDemo } from './portfolio/PortfolioDemo'
import { CheckoutDemo } from './spring/CheckoutDemo'
import { StoreArchitecture } from './store/StoreArchitecture'
import { TenderExplorer } from './tenders/TenderExplorer'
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
        {slug === 'microservices-graph' && <DependencyDemo locale={locale} />}
        {slug === 'spring-microservices' && <CheckoutDemo locale={locale} />}
        {slug === 'public-tenders' && <TenderExplorer locale={locale} />}
        {slug === 'aseds-store' && project.repository && <StoreArchitecture locale={locale} repository={project.repository} />}
        {slug === 'portfolio' && project.repository && <PortfolioDemo locale={locale} repository={project.repository} />}
        {content.details?.map(({ title, body }) => (
          <section key={title}>
            <h2 className="font-display text-2xl font-medium tracking-tight text-pretty text-foreground">{title}</h2>
            <p className="mt-1.5 leading-relaxed text-pretty">{body}</p>
          </section>
        ))}
        {slug === 'microservices-graph' && (
          <aside className="border-l-2 border-primary/40 pl-4 text-sm">
            <p>{graphContent[locale].paper} · Farsi, Allaki, En-Nouaary &amp; Dahchour (2025)</p>
            <a className="mt-1 block text-pretty font-medium text-foreground hover:text-primary"
              href="https://inass.org/wp-content/uploads/2025/03/2025063059-2.pdf">
              An Iterative Approach for Detecting and Resolving Cyclic Dependencies Anti-Pattern in
              Microservices Architectures <FiArrowUpRight aria-hidden className="inline" />
            </a>
          </aside>
        )}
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
