'use client'

import { useState } from 'react'
import snapshot from '@/data/fpl-portfolio-snapshot.json'
import type { Locale } from '@/lib/i18n'
import { fplContent } from './content'
import styles from './Fpl.module.css'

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
    <div className={styles.rankings}>
      <label htmlFor="fpl-ranking-metric">
        {text.rank}
        <select
          id="fpl-ranking-metric"
          value={metric}
          onChange={event => setMetric(event.target.value as Metric)}
        >
          {metrics.map(item => <option key={item} value={item}>{text[item]}</option>)}
        </select>
      </label>
      <table>
        <caption className="sr-only">{text.snapshot}</caption>
        <thead>
          <tr>
            <th scope="col">{text.player}</th>
            <th scope="col">{text[metric]}</th>
            <th scope="col">{text.minutes}</th>
            <th scope="col" className="max-xs:sr-only">{text.weeks}</th>
            <th scope="col">{text.price}</th>
          </tr>
        </thead>
        <tbody>
          {players.map(player => (
            <tr key={player.name + player.club}>
              <th scope="row">
                {player.name}
                <span className="block text-xs font-normal text-muted-foreground">{player.club}</span>
              </th>
              <td>
                <div className={styles.score}>
                  <span aria-hidden style={{ width: Math.max(0, (player[metric] ?? 0) / maxValue * 100) + '%' }} />
                  {displayMetric(player[metric])}
                </div>
              </td>
              <td>{numbers.format(player.minutes)}</td>
              <td className="max-xs:sr-only">{player.weeks}</td>
              <td>£{numbers.format(player.price)}m</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
