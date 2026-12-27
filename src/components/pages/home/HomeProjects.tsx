import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import projects from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { ProjectList } from './ProjectList'

export function HomeProjects({ locale }: { locale: Locale }) {
  const { projects: labels, lab } = getDictionary(locale)

  return (
    <section id="projects">
      <ProjectList title={labels.selected} more={labels.all} less={labels.less}>
        {projects.map((project, index) => (
          <li key={project.id}>
            <Link
              href={getLocalizedPath(project.link, locale)}
              className="group flex items-center gap-3 py-4 active:opacity-75 sm:gap-5 sm:py-[1.125rem]"
            >
              <span className="hidden font-mono text-xs text-muted-foreground sm:inline" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
              <Image src={`/art/${project.id}.webp`} width={48} height={48} alt=""
                className="size-10 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 sm:size-12" />
              <span className="flex-1">
                <span className="block text-[1rem] font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {project.name}
                </span>
                <span className="mt-0.5 block text-sm leading-relaxed text-pretty">{project.locales[locale].summary}</span>
              </span>
              <FiArrowUpRight aria-hidden className="size-5 shrink-0 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
            </Link>
          </li>
        ))}
      </ProjectList>
      <Link href={getLocalizedPath('/lab', locale)} className="text-action group mt-4 text-foreground">
        <Image src="/art/portfolio.webp" width={28} height={28} alt="" className="mr-1" />
        {lab.link}
        <FiArrowRight aria-hidden className="motion-safe:transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  )
}
