'use client'

import { useState } from 'react'
import snapshot from '@/data/fpl-portfolio-snapshot.json'
import type { Locale } from '@/lib/i18n'
import { fplContent } from './content'

const metrics = ['points', 'ownership', 'xg'] as const
type Metric = (typeof metrics)[number]

export function FplRankings({ locale }: { locale: Locale }) {
  const text = fplContent[locale]
  const [metric, setMetric] = useState<Metric>('points')
  const numbers = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const players = [...snapshot.players].sort(
    (a, b) => (b[metric] ?? -Infinity) - (a[metric] ?? -Infinity) || a.name.localeCompare(b.name, locale),
  )
  const maxValue = Math.max(1, ...players.map((player) => player[metric] ?? 0))
  const displayMetric = (value: number | null) =>
    value === null ? '—' : numbers.format(value) + (metric === 'ownership' ? '%' : '')

  return (
    <div className="grid min-w-0 border-t border-border lg:grid-cols-[0.82fr_1.18fr]">
      <div className="min-w-0 bg-muted/35 p-5 sm:p-7">
        <label htmlFor="fpl-ranking-metric" className="mb-2 block text-xs font-medium text-foreground">
          {text.rank}
        </label>
        <select
          id="fpl-ranking-metric"
          value={metric}
          onChange={(event) => setMetric(event.target.value as Metric)}
          className="mb-6 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {metrics.map((item) => <option key={item} value={item}>{text[item]}</option>)}
        </select>
        <ol className="grid gap-3" aria-label={text[metric]}>
          {players.map((player) => {
            const value = player[metric]
            return (
              <li key={player.name + player.club} className="grid grid-cols-[6rem_minmax(1rem,1fr)_3.5rem] items-center gap-2 text-xs">
                <span className="min-w-0 truncate font-medium text-foreground" title={player.name}>{player.name}</span>
                <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-border">
                  <div className="h-full rounded-full bg-emerald-700 dark:bg-emerald-400" style={{ width: Math.max(0, (value ?? 0) / maxValue * 100) + '%' }} />
                </div>
                <span className="text-right font-mono tabular-nums text-foreground">{displayMetric(value)}</span>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="min-w-0 overflow-x-auto border-t border-border lg:border-l lg:border-t-0">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{text.snapshot}</caption>
          <thead className="border-b border-border bg-muted/30 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">{text.player}</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-medium">{text[metric]}</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-medium">{text.minutes}</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-right font-medium">{text.weeks}</th>
              <th scope="col" className="whitespace-nowrap px-4 py-3 text-right font-medium">{text.price}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {players.map((player) => (
              <tr key={player.name + player.club}>
                <th scope="row" className="px-4 py-2.5 font-medium text-foreground">
                  {player.name}<span className="block max-w-32 truncate text-xs font-normal text-muted-foreground" title={player.club}>{player.club}</span>
                </th>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">{displayMetric(player[metric])}</td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">{numbers.format(player.minutes)}</td>
                <td className="px-3 py-2.5 text-right font-mono tabular-nums">{player.weeks}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono tabular-nums">£{numbers.format(player.price)}m</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-border px-5 py-3 text-xs text-muted-foreground lg:col-span-2">{text.window}</p>
    </div>
  )
}
