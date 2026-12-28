'use client'

import { useState, type MouseEvent } from 'react'
import sample from '@/data/fpl-player-comparison.json'
import type { Locale } from '@/lib/i18n'
import { fplContent } from './content'
import styles from './Fpl.module.css'

const axes = {
  ownership: { max: 80, split: 10 },
  price: { max: 16, split: 6 },
  minutes: { max: 1400, split: 900 },
  xg: { max: 12, split: 2 },
}
type Metric = keyof typeof axes
type Player = typeof sample.players[number]
const metrics = Object.keys(axes) as Metric[]
const maxPoints = 105

function medianPoints(group: Player[]) {
  const values = group.map(p => p.points).sort((a, b) => a - b)
  const mid = Math.floor(values.length / 2)
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2
}

export function PlayerComparison({ locale }: { locale: Locale }) {
  const t = fplContent[locale]
  const [metric, setMetric] = useState<Metric>('ownership')
  const [position, setPosition] = useState(0)
  const [regulars, setRegulars] = useState(false)
  const [selected, setSelected] = useState(504) // Vuskovic
  const { max, split } = axes[metric]
  const players = sample.players.filter(p =>
    (!position || p.position === position) && (!regulars || p.minutes >= 900))
  const player = players.find(p => p.id === selected) ?? players.reduce((a, b) => a.points >= b.points ? a : b)
  const groups = [players.filter(p => p[metric] < split), players.filter(p => p[metric] >= split)]
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const format = (key: Metric, value: number) => {
    const n = number.format(value)
    if (key === 'price') return '£' + n + 'm'
    return key === 'ownership' ? n + '%' : n
  }
  const x = (p: Player) => p[metric] / max * 100 + '%'
  const y = (p: Player) => (1 - p.points / maxPoints) * 100 + '%'
  const labelOnLeft = player[metric] > max / 2
  const teammate = metric === 'ownership' && player.id === 504
    ? players.find(p => p.id === 115) // De Cuyper
    : undefined

  function pick(event: MouseEvent<SVGSVGElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const distance = (p: Player) => Math.hypot(
      event.clientX - left - p[metric] / max * width,
      event.clientY - top - (1 - p.points / maxPoints) * height,
    )
    const closest = players.reduce((a, b) => distance(a) <= distance(b) ? a : b)
    if (distance(closest) < 22) setSelected(closest.id)
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.filters}>
        <label>{t.compare}
          <select value={metric} onChange={e => setMetric(e.target.value as Metric)}>
            {metrics.map(key => <option key={key} value={key}>{t[key]}</option>)}
          </select>
        </label>
        <label>{t.position}
          <select value={position} onChange={e => setPosition(Number(e.target.value))}>
            {t.positions.map((name, i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
        <label className={styles.check}>
          <input type="checkbox" checked={regulars} onChange={e => setRegulars(e.target.checked)} />
          {t.regulars}
        </label>
      </div>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-foreground">{t.points} · {players.length} {t.players}</span>
        <time dateTime={sample.observedAt}>{new Date(sample.observedAt).toLocaleDateString(locale, { dateStyle: 'medium', timeZone: 'UTC' })}</time>
      </div>
      <div className={styles.plot}>
        <svg width="100%" height="100%" role="img" aria-label={`${t.points} × ${t[metric]}, ${players.length} ${t.players}`} onClick={pick}>
          {[0, 25, 50, 75, 100].map(value => (
            <g key={value}>
              <line x1="0" x2="100%" y1={(1 - value / maxPoints) * 100 + '%'} y2={(1 - value / maxPoints) * 100 + '%'} stroke="var(--border)" />
              <text x="-8" textAnchor="end" y={(1 - value / maxPoints) * 100 + '%'} dy="0.35em">{value}</text>
            </g>
          ))}
          <line x1={split / max * 100 + '%'} x2={split / max * 100 + '%'} y1="0" y2="100%" stroke="currentColor" strokeDasharray="3 4" />
          {players.map(p => (
            <circle key={p.id} cx={x(p)} cy={y(p)} r="3.6" data-side={Number(p[metric] >= split)}>
              <title>{`${p.name} · ${format(metric, p[metric])} · ${p.points} ${t.points}`}</title>
            </circle>
          ))}
          {teammate && (
            <text className={styles.playerName} x={x(teammate)} y={y(teammate)} dx="7" dy="-8">
              {teammate.name}
            </text>
          )}
          <circle cx={x(player)} cy={y(player)} r="6" className={styles.selected} />
          <text className={styles.playerName} x={x(player)} y={y(player)}
            textAnchor={labelOnLeft ? 'end' : 'start'} dx={labelOnLeft ? -8 : 8}
            dy={player.points > 93 ? 16 : -8}>{player.name}</text>
        </svg>
        {[0, 1, 2, 3, 4].map(i =>
          <span key={i} style={{ left: i * 25 + '%' }}>{format(metric, max * i / 4)}</span>)}
      </div>

      <div className={styles.medians} aria-live="polite" aria-atomic="true">
        {groups.map((group, i) => (
          <div key={i}>
            <span className={styles.legend} data-side={i}>
              {t[metric]} <span className="whitespace-nowrap">{i ? '≥' : '<'} {format(metric, split)}</span>
            </span>
            {group.length
              ? <p>{t.median} <strong>{number.format(medianPoints(group))}</strong><br />{group.length} {t.players}</p>
              : <p>{t.none}</p>}
          </div>
        ))}
      </div>
      <div className={styles.inspector}>
        <label>
          {t.inspect}
          <select className="mt-1" value={player.id} onChange={e => setSelected(Number(e.target.value))}>
            {players.map(p => <option key={p.id} value={p.id}>{p.name} · {p.club}</option>)}
          </select>
        </label>
        <dl aria-live="polite" className="flex flex-wrap justify-between gap-x-4 gap-y-1">
          {(['points', ...metrics] as const).map(key => (
            <div key={key}>
              <dt>{t[key]}</dt>
              <dd className="font-mono text-sm font-medium text-foreground">{key === 'points' ? player.points : format(key, player[key])}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
