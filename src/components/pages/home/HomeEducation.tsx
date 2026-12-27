import Image from 'next/image'
import educationList from '@/data/education.json'
import { getDictionary, type Locale } from '@/lib/i18n'

export function HomeEducation({ locale }: { locale: Locale }) {
  return (
    <section>
      <h2 className="section-title mb-2">{getDictionary(locale).education.title}</h2>
      {educationList.map((edu) => {
        const degree = edu.locales[locale]
        return (
          <div key={edu.id} className="flex gap-4 border-t pt-5">
            <Image className="size-11 shrink-0 rounded bg-white object-contain p-1"
              width={44} height={44} src={edu.logo} alt="" />
            <div className="text-sm leading-relaxed">
              <div className="flex flex-wrap justify-between gap-x-3">
                <h3 className="text-[1rem] font-semibold text-foreground">{degree.degree}</h3>
                <span className="font-mono text-xs">{degree.period}</span>
              </div>
              <p>{edu.institution} · {degree.location}</p>
              <p className="mt-2">{degree.description}</p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
