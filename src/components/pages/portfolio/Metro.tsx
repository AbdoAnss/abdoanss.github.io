import { useEffect, useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiCode, FiPause, FiPlay } from 'react-icons/fi'
import type { Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { portfolioText } from './content'
import { MetroMap, stationPosition } from './MetroMap'
import styles from './Metro.module.css'

const sources = [
  'src/data/projects.json',
  'src/components/pages/ProjectPage.tsx',
  '.github/workflows/deploy.yml',
  'src/components/pages/portfolio/postcard.ts',
]

export function Metro({ locale, repository }: { locale: Locale; repository: string }) {
  const t = portfolioText[locale]
  const [stop, setStop] = useState(0)
  const [riding, setRiding] = useState(false)
  const last = t.stops.length - 1
  const [, title, body] = t.stops[stop]

  useEffect(() => {
    if (!riding) return
    const timer = setTimeout(() => {
      setStop(stop + 1)
      if (stop + 1 === last) setRiding(false)
    }, 8500)
    return () => clearTimeout(timer)
  }, [riding, stop, last])

  function toggleRide() {
    playSound()
    if (!riding) {
      const next = stop === last ? 0 : stop + 1
      setStop(next)
      setRiding(next !== last)
    } else {
      setRiding(false)
    }
  }

  return (
    <section id="metro" aria-labelledby="journey-title">
      <h2 id="journey-title" className="font-display text-2xl font-medium tracking-tight text-foreground">{t.journey}</h2>
      <p className="mt-1.5 text-pretty">{t.guide}</p>
      <div className={styles.metro}>
        <div className={styles.sign}>
          <span className={styles.emblem} aria-hidden>M</span>
          <span className={styles.line} aria-hidden>P</span>
          <span className={styles.destination}>{t.stops[0][0]} <FiArrowRight aria-hidden /> {t.stops[last][0]}</span>
          <button type="button" onClick={toggleRide}>
            {riding ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}{riding ? t.pause : t.ride}
          </button>
        </div>
        <fieldset className={styles.map}>
          <legend className="sr-only">{t.journey}</legend>
          <MetroMap stop={stop} />
          <MetroMap compact stop={stop} />
          {t.stops.map(([name], i) => (
            <label key={name} style={stationPosition(i)}>
              <input type="radio" className="sr-only" name="portfolio-stop" checked={i === stop}
                onClick={() => setRiding(false)}
                onChange={() => { setStop(i); setRiding(false); playSound() }} />
              <span className={styles.name}>{name}</span>
            </label>
          ))}
        </fieldset>
        <div className={styles.caption}>
          <div role="status" aria-atomic="true">
            <div className={styles.number}>{t.station} 0{stop + 1} / 0{last + 1}</div>
            <h3 className="mt-1.5 text-[1.0625rem] leading-snug font-semibold text-foreground">{title}</h3>
            <p className="mt-1.5 text-pretty">{body}</p>
          </div>
          <a className="text-action mt-1.5 font-mono text-primary" href={`${repository}/blob/main/${sources[stop]}`}>
            <FiCode aria-hidden />{sources[stop].split('/').pop()}<FiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
