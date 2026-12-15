import Link from 'next/link'
import { ArrowLeft01Icon, GithubIcon } from '@hugeicons/core-free-icons'
import { Container } from '@/components/layout/Container'
import { buttonVariants } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import snapshot from '@/data/fpl-portfolio-snapshot.json'
import { getLocalizedPath, type Locale } from '@/lib/i18n'
import { FplRankings } from './FplRankings'
import { fplContent } from './content'

export function FplPortfolio({ locale = 'en' }: { locale?: Locale }) {
  const text = fplContent[locale]
  const numbers = new Intl.NumberFormat(locale)
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
  const coverage = snapshot.historyPlayers / snapshot.rosterPlayers * 100

  return (
    <Container variant="wide" lang={locale} className="max-w-5xl">
      <Link href={getLocalizedPath('/', locale)} className="inline-flex items-center gap-2 text-sm hover:text-foreground">
        <Icon icon={ArrowLeft01Icon} className="size-4" />
        {text.back}
      </Link>

      <header className="mb-8 mt-7 grid items-end gap-5 sm:grid-cols-[1fr_auto] sm:gap-8">
        <div>
          <h1 className="max-w-2xl text-balance font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {text.title}
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed">{text.description}</p>
        </div>
        <a href="https://github.com/AbdoAnss/fpl-data-platform" className={buttonVariants({ variant: 'outline' })}>
          <Icon icon={GithubIcon} className="size-4" />
          {text.code}
        </a>
      </header>

      <section aria-labelledby="fpl-demo" className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-5 sm:px-7">
          <div>
            <h2 id="fpl-demo" className="text-lg font-semibold text-foreground">{text.snapshot}</h2>
            <p className="mt-1 text-sm">{text.snapshotNote}</p>
          </div>
          <time dateTime={snapshot.observedAt} className="text-xs font-mono text-muted-foreground">
            {snapshot.season} · {date.format(new Date(snapshot.observedAt))}
          </time>
        </div>
        <dl className="grid grid-cols-3 border-t border-border">
          {([
            [text.roster, snapshot.rosterPlayers],
            [text.history, snapshot.historyPlayers],
            [text.appearances, snapshot.appearancePlayers],
          ] as const).map(([label, value], index) => (
            <div key={label} className="border-r border-border px-3 py-4 last:border-r-0 sm:px-7">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-foreground sm:text-3xl">{numbers.format(value)}</dd>
              {index === 1 && (
                <div
                  role="progressbar"
                  aria-label={text.history}
                  aria-valuenow={value}
                  aria-valuemin={0}
                  aria-valuemax={snapshot.rosterPlayers}
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
                >
                  <div aria-hidden="true" className="h-full rounded-full bg-emerald-700 dark:bg-emerald-400" style={{ width: coverage + '%' }} />
                </div>
              )}
            </div>
          ))}
        </dl>
        <FplRankings locale={locale} />
      </section>

      <section aria-labelledby="fpl-pipeline" className="mt-10 border-t border-border pt-6">
        <h2 id="fpl-pipeline" className="text-lg font-semibold text-foreground">{text.pipeline}</h2>
        <ol className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {text.layers.map(([title, body]) => (
            <li key={title} className="border-l-2 border-emerald-700/50 pl-4 dark:border-emerald-400/60">
              <h3 className="font-medium text-foreground">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  )
}
