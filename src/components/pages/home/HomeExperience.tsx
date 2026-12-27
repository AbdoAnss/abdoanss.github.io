import Image from 'next/image'
import { FiMinus, FiPlus } from 'react-icons/fi'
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
          return (
            <li key={exp.id} className="py-6">
              <details className="group">
                <summary className="grid cursor-pointer list-none items-start gap-x-6 gap-y-3 rounded-lg sm:grid-cols-[11rem_1fr] [&::-webkit-details-marker]:hidden">
                  <Image src={exp.art} alt="" width={480} height={237}
                    className="aspect-[2] w-full rounded-lg object-cover sm:mt-1 sm:aspect-[3/2]" />
                  <span>
                    <span className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span>
                        <strong className="text-[1.0625rem] font-semibold tracking-tight text-foreground">{exp.company}</strong>
                        <span className="ml-2 text-sm">{role.location}</span>
                      </span>
                      <span className="font-mono text-xs">{role.period}</span>
                    </span>
                    <span className="mt-0.5 block font-medium text-foreground">{role.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-pretty">{role.description}</span>
                    <span className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
                      <span className="flex flex-wrap gap-1.5">
                        {exp.skills.map((skill, index) => (
                          <span key={skill} className={`rounded-md border bg-card px-2 py-1 ${index < previewCount ? 'flex' : 'hidden group-open:flex'}`}>
                            <Technology name={skill} />
                          </span>
                        ))}
                      </span>
                      <span className="inline-flex items-center gap-1 py-1 font-medium group-hover:text-primary group-open:hidden">
                        <FiPlus aria-hidden /> {labels.more}
                      </span>
                      <span className="hidden items-center gap-1 py-1 font-medium group-hover:text-primary group-open:inline-flex">
                        <FiMinus aria-hidden /> {labels.less}
                      </span>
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
