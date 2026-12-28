'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { FiChevronsLeft, FiChevronsRight, FiDownload, FiEdit3 } from 'react-icons/fi'
import type { Locale } from '@/lib/i18n'
import { Metro } from './Metro'
import { portfolioText } from './content'
import { frame, loadArtwork, paintCard } from './postcard'
import styles from './PortfolioDemo.module.css'

function Postcard({ locale }: { locale: Locale }) {
  const t = portfolioText[locale]
  const [daylight, setDaylight] = useState(50)
  const [message, setMessage] = useState(t.greeting)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [art, setArt] = useState<Awaited<ReturnType<typeof loadArtwork>>>()
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadArtwork().then(images => {
      if (!cancelled) setArt(images)
    }).catch(() => {
      if (!cancelled) setFailed(true)
    })
    return () => { cancelled = true }
  }, [attempt])

  useEffect(() => {
    if (art && canvas.current) paintCard(canvas.current, art, daylight, message)
  }, [art, daylight, message])

  function download() {
    if (!canvas.current || !art) return
    const link = document.createElement('a')
    link.href = canvas.current.toDataURL('image/png')
    link.download = 'paris.png'
    link.click()
  }

  return (
    <section id="portfolio-demo" aria-labelledby="postcard-title">
      <h2 className={styles.title} id="postcard-title">{t.title}</h2>
      <p className="mt-1.5 text-pretty">{t.intro}</p>
      <div className={styles.card}>
        <canvas ref={canvas} width={frame.width} height={frame.height} role="img" aria-label={t.scene} />
        <div className={styles.skyline} style={{
          insetInline: `${100 * frame.inset / frame.width}%`,
          top: `${100 * frame.inset / frame.height}%`,
          height: `${100 * frame.photoHeight / frame.height}%`,
        }}>
          {!art && <Image src="/art/paris-day.webp" fill alt="" loading="eager" />}
          <input type="range" min="0" max="100" value={daylight} disabled={!art}
            aria-label={t.light} aria-valuetext={`${daylight}%`}
            onChange={event => setDaylight(event.target.valueAsNumber)} />
          {art && <span aria-hidden className={styles.handle} style={{ left: daylight + '%' }}>
            <span><FiChevronsLeft /><FiChevronsRight /></span>
          </span>}
        </div>
      </div>
      {failed && <p role="alert">{t.error}{' '}
        <button type="button" className="text-action text-primary" onClick={() => {
          setFailed(false)
          setAttempt(n => n + 1)
        }}>{t.retry}</button>
      </p>}
      <div className={styles.tools}>
        <label>
          <FiEdit3 aria-hidden />
          <input type="text" aria-label={t.edit} placeholder={t.edit} maxLength={36} value={message}
            onChange={e => setMessage(e.target.value)} />
        </label>
        <button type="button" onClick={download} disabled={!art}>
          <FiDownload aria-hidden />{t.save}
        </button>
      </div>
    </section>
  )
}

export function PortfolioDemo({ locale, repository }: { locale: Locale; repository: string }) {
  return (
    <>
      <Postcard key={locale} locale={locale} />
      <Metro locale={locale} repository={repository} />
    </>
  )
}
