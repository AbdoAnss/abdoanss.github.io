import Image from 'next/image'
import Link from 'next/link'
import { FiArrowLeft, FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { Container } from '@/components/layout/Container'
import { PageTitle } from '@/components/layout/PageTitle'
import snapshot from '@/data/fpl-portfolio-snapshot.json'
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n'
import { Technology } from '../home/Technology'
import { FplPipeline } from './FplPipeline'
import { FplRankings } from './FplRankings'
import { PlayerComparison } from './PlayerComparison'
import { fplContent } from './content'
import styles from './Fpl.module.css'

const repository = 'https://github.com/AbdoAnss/fpl-data-platform'

export function FplPortfolio({ locale = 'en' }: { locale?: Locale }) {
  const text = fplContent[locale]
  const dict = getDictionary(locale).projects

  return (
    <Container lang={locale}>
      <Link className="text-action" href={getLocalizedPath('/', locale) + '#projects'}>
        <FiArrowLeft aria-hidden />{dict.title}
      </Link>
      <article className="mt-7 max-w-[68ch] space-y-8">
        <header>
          <div className="flex items-center gap-3 sm:gap-4">
            <Image src="/art/fpl-data-platform.webp" alt="" width={52} height={52} className="size-11 shrink-0 sm:size-13" />
            <PageTitle className="pt-1">{text.title}</PageTitle>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {['Go', 'Airflow', 'PySpark', 'Delta Lake', 'dbt', 'Databricks'].map(tag => (
              <li key={tag}><Technology name={tag} /></li>
            ))}
          </ul>
          <p className="mt-5 border-t pt-6 text-[1.0625rem] leading-relaxed text-pretty text-foreground">
            {text.description}
          </p>
        </header>

        <section id="fpl-comparison" aria-labelledby="fpl-question">
          <h2 id="fpl-question" className={styles.heading}>{text.question}</h2>
          <p className="mt-1.5 text-pretty">{text.intro}</p>
          <p className="mt-2 text-pretty">{text.prompt}</p>
          <PlayerComparison locale={locale} />
          <p className="mt-2 text-xs text-pretty">{text.scope}</p>
        </section>

        <section className="space-y-2 text-pretty">
          <h2 className={styles.heading}>{text.finding}</h2>
          <p>{text.result}</p>
          <p>{text.limit}</p>
        </section>

        <FplPipeline locale={locale} repository={repository} />

        <section id="fpl-demo" aria-labelledby="fpl-form">
          <h2 id="fpl-form" className={styles.heading}>{text.snapshot}</h2>
          <p className="mt-1.5 text-pretty">{text.snapshotNote}</p>
          <p className="mt-3 text-xs font-medium">
            <time dateTime={snapshot.observedAt}>
              {snapshot.season} · {new Date(snapshot.observedAt).toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' })}
            </time>
          </p>
          <FplRankings locale={locale} />
          <p className="mt-2 text-xs leading-relaxed text-pretty">
            {text.window} {text.coverage(snapshot.rosterPlayers, snapshot.historyPlayers, snapshot.appearancePlayers)}
          </p>
        </section>

        <footer className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-foreground">
          <a className="text-action" href={repository}>
            <FiGithub aria-hidden />{dict.source}<FiArrowUpRight aria-hidden />
          </a>
          <Link className="text-action" href={getLocalizedPath('/projects/go-fantasy-pl', locale)}>
            {text.sdk}<FiArrowUpRight aria-hidden />
          </Link>
        </footer>
      </article>
    </Container>
  )
}
