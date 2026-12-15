import { FiChevronDown } from 'react-icons/fi'
import { SectionHeaderTitle } from '@/components/layout/SectionHeader'
import experiences from '@/data/experiences.json'
import { getDictionary, type Locale } from '@/lib/i18n'

export function HomeExperience({ locale = 'en' }: { locale?: Locale }) {
  return (
    <section id="experience" className="scroll-mt-8">
      <SectionHeaderTitle className="mb-6">
        {getDictionary(locale).experience.title}
      </SectionHeaderTitle>
      <div className="space-y-4">
        {experiences.map((exp) => {
          const loc = exp.locales[locale]
          return (
            <details
              key={exp.id}
              open={exp.id === 'sap'}
              className="group rounded-xl border bg-card transition-colors hover:border-primary/40"
            >
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={exp.logo}
                  alt=""
                  className="size-12 rounded-lg border bg-white object-contain p-1.5"
                />
                <div>
                  <h3 className="font-semibold text-foreground sm:text-lg">{loc.title}</h3>
                  <p className="text-sm">
                    {exp.company} · {loc.location} · {loc.period}
                  </p>
                </div>
                <FiChevronDown className="size-5 transition-transform group-open:rotate-180" />
                <p className="col-span-full max-w-[80ch] leading-relaxed text-pretty sm:col-start-2 sm:col-end-3">
                  {loc.description}
                </p>
              </summary>
              <div className="px-5 pb-6 sm:pr-16 sm:pl-22">
                <ul className="max-w-[80ch] list-disc space-y-2 pl-4 leading-relaxed marker:text-primary">
                  {loc.highlights.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <li className="rounded bg-muted px-2 py-1 font-mono text-xs" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
