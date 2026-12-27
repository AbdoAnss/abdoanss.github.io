import Image from 'next/image'
import { FiChevronDown } from 'react-icons/fi'
import experiences from '@/data/experiences.json'
import { getDictionary, type Locale } from '@/lib/i18n'
import { Technology } from './Technology'

const previewCount = 4

export function HomeExperience({ locale }: { locale: Locale }) {
  const labels = getDictionary(locale).experience

  return (
    <section id="experience">
      <h2 className="section-title mb-2">{labels.title}</h2>
      <ol className="divide-y border-y">
        {experiences.map((exp) => {
          const role = exp.locales[locale]
          const remaining = exp.skills.length - previewCount
          return (
            <li key={exp.id} className="py-6">
              <details className="group">
                <summary className="grid cursor-pointer list-none items-start gap-x-6 gap-y-3 rounded-lg sm:grid-cols-[11rem_1fr] [&::-webkit-details-marker]:hidden">
                  <Image src={exp.art} alt="" width={480} height={237}
                    className="aspect-[2] w-full rounded-lg object-cover sm:mt-1 sm:aspect-[3/2]" />
                  <span>
                    <span className="flex items-center justify-between gap-2">
                      <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-2">
                        <span>
                          <strong className="text-[1.0625rem] font-semibold tracking-tight text-foreground">{exp.company}</strong>
                          <span className="ml-2 text-sm">{role.location}</span>
                        </span>
                        <span className="font-mono text-xs">{role.period}</span>
                      </span>
                      <span className="relative grid size-8 shrink-0 place-items-center rounded-full border text-foreground transition-colors group-open:bg-primary/5 group-open:text-primary group-hover:border-primary/50 group-hover:text-primary">
                        <span aria-hidden className="absolute -inset-px rounded-full border-2 border-transparent border-t-primary motion-safe:transition-transform motion-safe:duration-500 group-open:rotate-[540deg]" />
                        <FiChevronDown aria-hidden className="size-4 motion-safe:transition-transform group-open:rotate-180" />
                        <span className="sr-only group-open:hidden">{labels.more}</span>
                        <span className="sr-only hidden group-open:block">{labels.less}</span>
                      </span>
                    </span>
                    <span className="block font-medium text-foreground">{role.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-pretty">{role.description}</span>
                    <span className="mt-3 flex flex-wrap gap-1.5 text-xs">
                      {exp.skills.map((skill, index) => (
                        <span key={skill} className={`rounded-md border bg-card px-2 py-1 ${index < previewCount ? 'flex' : 'hidden group-open:flex'}`}>
                          <Technology name={skill} />
                        </span>
                      ))}
                      {remaining > 0 && <span className="self-center px-1 font-mono group-open:hidden">+{remaining}</span>}
                    </span>
                  </span>
                </summary>
                <ul className="mt-4 list-disc space-y-2 border-t pt-4 pl-4 text-sm leading-relaxed motion-safe:animate-[reveal_180ms_ease-out] sm:ml-50">
                  {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </details>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
