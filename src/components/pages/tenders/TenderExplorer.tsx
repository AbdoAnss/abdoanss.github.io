'use client'

import { useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiDatabase, FiDownload, FiFileText, FiGlobe, FiGrid, FiMousePointer, FiMaximize } from 'react-icons/fi'
import snapshot from '@/data/tenders-snapshot.json'
import type { Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { tenderText } from './content'
import styles from './TenderExplorer.module.css'

const years = [2024, 2025] as const
const measures = ['names', 'orders'] as const
// Keep the same vertical scale when switching years.
const scale = Math.max(...years.flatMap(year => snapshot[year].groups.map(group => group.orders)))

function downloadUrl(locale: Locale) {
  const t = tenderText[locale]
  const rows = years.flatMap(year => snapshot[year].groups.map(group => [
    year, group.wins, group.names, group.orders, group.medianQuotes,
    group.medianMad.toLocaleString(locale, { useGrouping: false, minimumFractionDigits: 2 }),
  ]))
  const header = [t.year, t.wins, t.names, t.orders, t.quotes, t.amount + ' (MAD)']
  const csv = [header, ...rows].map(row => row.join(locale === 'en' ? ',' : ';')).join('\r\n')
  return 'data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv)
}

export function TenderExplorer({ locale }: { locale: Locale }) {
  const t = tenderText[locale]
  const [year, setYear] = useState<typeof years[number]>(2025)
  const [index, setIndex] = useState(3)
  const { notices, groups } = snapshot[year]
  const selected = groups[index]
  const totalNames = groups.reduce((sum, group) => sum + group.names, 0)
  const totalOrders = groups.reduce((sum, group) => sum + group.orders, 0)

  return (
    <>
      <section id="tender-demo" aria-labelledby="tender-heading">
        <h2 id="tender-heading" className="font-display text-2xl font-medium tracking-tight text-pretty text-foreground">
          {t.title}
        </h2>
        <p className="mt-1.5 text-pretty">{t.intro}</p>
        <div className={styles.explorer}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
              {measures.map(key => <span key={key} className={styles.legend} data-series={key}>{t[key]}</span>)}
            </div>
            <fieldset className="inline-flex rounded-lg bg-muted p-0.5">
              <legend className="sr-only">{t.year}</legend>
              {years.map(value => (
                <label key={value} className={styles.year}>
                  <input className="sr-only" type="radio" name="year" checked={year === value}
                    onChange={() => { setYear(value); playSound() }} />
                  {value}
                </label>
              ))}
            </fieldset>
          </div>

          <fieldset className="mt-4">
            <legend className="sr-only">{t.wins}</legend>
            <div className={styles.chart}>
              {groups.map((group, i) => (
                <label key={group.wins} className={styles.group}>
                  <input type="radio" name="wins" checked={i === index} className="sr-only"
                    aria-label={`${group.wins} · ${t.names} ${group.names} · ${t.orders} ${group.orders}`}
                    onChange={() => { setIndex(i); playSound() }} />
                  <span className={styles.bars} aria-hidden>
                    {measures.map(key => (
                      <span key={key} className={styles.bar} data-series={key}
                        style={{ height: (100 * group[key] / scale) + '%' }}>
                        <span>{group[key]}</span>
                      </span>
                    ))}
                  </span>
                  <span className={styles.range}>{group.wins}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-center text-xs">{t.wins}</p>
          </fieldset>

          <div role="status" aria-atomic="true" className="mt-4 border-t pt-4">
            <p className="font-medium text-pretty text-foreground">
              {t.caption(selected.names, totalNames, selected.orders, totalOrders)}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-pretty">{t.quotes}</dt>
                <dd className={styles.metric}>{selected.medianQuotes}</dd>
              </div>
              <div>
                <dt className="text-xs text-pretty">{t.amount}</dt>
                <dd className={styles.metric}>{selected.medianMad.toLocaleString(locale, { maximumFractionDigits: 0 })} MAD</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-pretty">
          {t.sample(notices.toLocaleString(locale), totalOrders, year)}
        </p>
        <div className="mt-1 flex flex-wrap gap-x-5">
          <a className="text-action text-xs" href="https://www.marchespublics.gov.ma/">
            {t.source} <FiArrowUpRight aria-hidden />
          </a>
          <a className="text-action text-xs" href={downloadUrl(locale)} download="nettoyage-2024-2025.csv">
            <FiDownload aria-hidden /> {t.download} (CSV)
          </a>
        </div>
      </section>
      <ExtractionFlow locale={locale} />
    </>
  )
}

function ExtractionFlow({ locale }: { locale: Locale }) {
  const t = tenderText[locale]
  const [pdf, setPdf] = useState(false)
  return (
    <section aria-labelledby="extraction-title">
      <h2 id="extraction-title" className="font-display text-2xl font-medium tracking-tight text-foreground">
        {t.pipeline}
      </h2>
      <div className={styles.flow}>
        <fieldset>
          <legend className="sr-only">{t.pipeline}</legend>
          {['HTML', 'PDF'].map(format => (
            <label key={format}>
              <input type="radio" name="format" className="sr-only" checked={pdf === (format === 'PDF')}
                onChange={() => { setPdf(format === 'PDF'); playSound() }} />
              {format === 'PDF' ? <FiFileText aria-hidden /> : <FiGlobe aria-hidden />}
              {format}
            </label>
          ))}
        </fieldset>
        <FiArrowRight aria-hidden />
        <span>{pdf ? <FiMaximize aria-hidden /> : <FiMousePointer aria-hidden />}{pdf ? 'Tesseract' : 'Playwright'}</span>
        <FiArrowRight aria-hidden />
        <span><FiDatabase aria-hidden />SQLite</span>
        <FiArrowRight aria-hidden />
        <span><FiGrid aria-hidden />Excel</span>
      </div>
      <p aria-live="polite" className="text-pretty">{pdf ? t.pdf : t.web}</p>
    </section>
  )
}
