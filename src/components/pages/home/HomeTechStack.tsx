import groups from '@/data/techstack.json'
import { getDictionary, type Locale } from '@/lib/i18n'
import { Technology } from './Technology'

export function HomeTechStack({ locale }: { locale: Locale }) {
  const skills = getDictionary(locale).tech_stack
  return (
    <section id="skills">
      <h2 className="section-title mb-2">{skills.title}</h2>
      <div className="divide-y border-y">
        {Object.entries(groups).map(([key, items]) => {
          const [title, description] = skills[key as keyof typeof groups]
          return (
            <div key={key} className="grid gap-3 py-5 sm:grid-cols-[2fr_3fr] sm:gap-8">
              <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-pretty">{description}</p>
              </div>
              <ul aria-label={title} className="flex flex-wrap content-center gap-x-5 gap-y-2 text-sm">
                {items.map((name) => (
                  <li key={name} className="flex"><Technology name={name} /></li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
