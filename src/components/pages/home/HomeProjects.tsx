'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  FiArrowUpRight,
  FiBox,
  FiDatabase,
  FiFileText,
  FiGitBranch,
  FiLayers,
  FiShoppingBag,
} from 'react-icons/fi'
import { SiGo } from 'react-icons/si'
import { SectionHeaderTitle } from '@/components/layout/SectionHeader'
import projects from '@/data/projects.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const icons = {
  'fpl-data-platform': [FiDatabase, 'bg-blue-500/10 text-primary'],
  'go-fantasy-pl': [SiGo, 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400'],
  'microservices-graph': [FiGitBranch, 'bg-violet-500/10 text-violet-600 dark:text-violet-300'],
  'spring-microservices': [FiBox, 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'],
  'public-tenders': [FiFileText, 'bg-amber-500/10 text-amber-700 dark:text-amber-400'],
  'aseds-store': [FiShoppingBag, 'bg-rose-500/10 text-rose-600 dark:text-rose-300'],
  portfolio: [FiLayers, 'bg-blue-500/10 text-primary'],
} as const

export function HomeProjects({ locale = 'en' }: { locale?: Locale }) {
  const dict = getDictionary(locale)
  const [filter, setFilter] = useState('all')
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="projects" className="scroll-mt-8 border-t pt-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <SectionHeaderTitle>{dict.projects.title}</SectionHeaderTitle>
        <div className="flex gap-1" role="group" aria-label={dict.projects.title}>
          {['all', 'Data', 'Backend', 'Web'].map((value) => (
            <button
              key={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted aria-pressed:bg-primary/10 aria-pressed:text-primary"
            >
              {value === 'all' ? dict.projects.all : value}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2" aria-live="polite">
        {visible.map((project) => {
          const [Icon, color] = icons[project.id as keyof typeof icons]
          return (
            <Link
              key={project.id}
              href={getLocalizedPath(project.link, locale)}
              className="group flex flex-col gap-4 rounded-xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-md hover:shadow-primary/5 focus-visible:outline-primary sm:p-6"
            >
              <div className="flex items-center gap-3">
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-lg', color)}>
                  <Icon size={project.id === 'go-fantasy-pl' ? 32 : 21} />
                </span>
                <h3 className="text-lg leading-tight font-semibold tracking-tight text-foreground">
                  {project.name}
                </h3>
                <FiArrowUpRight className="ml-auto size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </div>
              <p className="text-[15px] leading-relaxed text-pretty">
                {project.locales[locale].description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded bg-muted px-2 py-1 font-mono text-xs">
                    {tag}
                  </li>
                ))}
              </ul>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
