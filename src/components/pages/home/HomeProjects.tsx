import Link from 'next/link'
import { DatabaseIcon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import {
  SectionHeader,
  SectionHeaderText,
  SectionHeaderTitle,
} from '@/components/layout/SectionHeader'
import { Badge, type BadgeVariant } from '@/components/ui/Badge'
import { Card, CardContent, CardHeader, CardIndicator, CardTitle } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import projectsData from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { SiGo, SiNeo4J, SiNextdotjs, SiPython, SiSpringboot } from 'react-icons/si'
import type { HTMLAttributes } from 'react'

const projectIcons: Record<string, React.ReactNode> = {
  'fpl-data-platform': <Icon icon={DatabaseIcon} className="size-4 text-emerald-700 dark:text-emerald-400" />,
  'go-fantasy-pl': <SiGo className="size-4 text-[#00ADD8]" />,
  'microservices-graph': <SiNeo4J className="size-4 text-[#4581C3]" />,
  'spring-microservices': <SiSpringboot className="size-4 text-[#6BA539]" />,
  'public-tenders': <SiPython className="size-4 text-[#3776AB]" />,
  'aseds-store': <SiNextdotjs className="size-4 text-foreground" />,
  portfolio: <SiNextdotjs className="size-4 text-foreground" />,
}

export interface HomeProjectsProps extends HTMLAttributes<HTMLElement> {
  locale?: Locale
}

export function HomeProjects({ locale = 'en', ...props }: HomeProjectsProps) {
  const dict = getDictionary(locale)

  return (
    <section id="projects" className="@container/projects scroll-mt-8" {...props}>
      <SectionHeader>
        <SectionHeaderTitle>{dict.projects.title}</SectionHeaderTitle>
        <SectionHeaderText>
          {dict.projects.subtitle}
        </SectionHeaderText>
      </SectionHeader>

      <div className="grid gap-4 sm:grid-cols-2">
        {projectsData.map((project) => {
          const loc = project.locales[locale] || project.locales.en
          const linkHref = getLocalizedPath(project.link, locale)

          return (
            <Card key={project.id} className="focus-within:ring-primary/40 motion-safe:hover:-translate-y-0.5">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-sm border border-border bg-muted/50">
                    {projectIcons[project.id]}
                  </div>

                  <CardTitle>
                    <Link
                      className="after:absolute after:inset-0 hover:underline focus-visible:outline-none"
                      href={linkHref}
                    >
                      {project.name}
                    </Link>
                  </CardTitle>

                  {project.status && (
                    <Badge variant={project.statusVariant as BadgeVariant} size="sm">
                      {project.status}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent>
                <p>{loc.description}</p>
              </CardContent>

              <CardIndicator className="pointer-events-none text-primary">
                <Icon icon={ArrowRight02Icon} />
              </CardIndicator>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
