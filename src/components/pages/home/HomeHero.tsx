import { getDictionary, type Locale } from '@/lib/i18n'
import { HomeCertifications } from './HomeCertifications'
import { HomeSocials } from './HomeSocials'

export function HomeHero({ locale }: { locale: Locale }) {
  const { hero } = getDictionary(locale)
  return (
    <section>
      <div className="skyline" aria-hidden />
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-10">
        <h1 className="font-display text-[clamp(1.9rem,9.7vw,3.35rem)] leading-none font-medium tracking-[-0.05em] text-foreground">
          {hero.name}
        </h1>
        <a href="#contact" className="mb-1 inline-flex items-center gap-2.5 text-sm hover:text-foreground">
          <span className="size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/12" />
          {hero.availability}
        </a>
      </div>
      <p className="mt-3 max-w-[65ch] text-[1rem] leading-relaxed text-pretty sm:text-[1.0625rem]">
        <span className="text-foreground">{hero.role}</span> {hero.intro}
      </p>
      <HomeSocials locale={locale} />
      <HomeCertifications locale={locale} />
    </section>
  )
}
