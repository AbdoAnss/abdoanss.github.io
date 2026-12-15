import { FiBookOpen, FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { buttonVariants } from '@/components/ui/Button'
import links from '@/data/links.json'
import { getDictionary, type Locale } from '@/lib/i18n'
import { DataStack } from './DataStack'

export function HomeHero({ locale = 'en' }: { locale?: Locale }) {
  const { hero } = getDictionary(locale)
  return (
    <section className="relative grid items-center pt-4 sm:pt-8 lg:grid-cols-[60%_40%]">
      <div className="relative z-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="ml-1 size-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/12" />
          {hero.availability}
          <span className="h-3 border-l" />
          <span className="flex items-center gap-1.5">
            <FiMapPin />
            {hero.location}
          </span>
        </div>
        <h1 className="mt-6 text-[clamp(1.8rem,8.8vw,3.85rem)] leading-[1.08] font-semibold tracking-[-0.06em] text-foreground">
          {hero.name}
        </h1>
        <p className="mt-3 text-xl font-medium tracking-tight text-primary sm:text-[1.7rem]">
          {hero.role}
        </p>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-pretty sm:text-[17px]">
          {hero.intro}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <a href="#contact" className={buttonVariants() + ' h-10 rounded-lg px-4'}>
            <FiMail />
            {hero.cta}
          </a>
          {(
            [
              [links.social.github, 'GitHub', FiGithub],
              [links.social.linkedin, 'LinkedIn', FiLinkedin],
            ] as const
          ).map(([url, label, Icon]) => (
            <a
              key={label}
              href={url}
              aria-label={label}
              className={buttonVariants({ variant: 'outline' }) + ' h-10 rounded-lg bg-card'}
            >
              <Icon />
              <span className="hidden sm:inline">{label}</span>
            </a>
          ))}
          <a
            href="/algorithm-handbook/index.html"
            className="inline-flex items-center gap-2 px-2 text-sm font-medium hover:text-primary"
          >
            <FiBookOpen />
            Algorithm Handbook
          </a>
        </div>
      </div>
      <DataStack />
    </section>
  )
}
