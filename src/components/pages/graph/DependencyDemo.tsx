'use client'

import { useState } from 'react'
import { FiCheckCircle, FiCornerLeftUp, FiRefreshCcw } from 'react-icons/fi'
import { type Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { graphContent } from './content'
import { ServiceIcon } from './ServiceIcon'
import styles from './DependencyDemo.module.css'

const services = ['payment', 'alerts', 'rewards'] as const
type Service = typeof services[number]

export function DependencyDemo({ locale }: { locale: Locale }) {
  const text = graphContent[locale]
  const [redirected, setRedirected] = useState<Service[]>([])

  // Checkout is a linear chain. Each lookup back to Orders closes exactly one cycle.
  const loops = services.filter(service => !redirected.includes(service))
  const shortest = loops.length
    ? [text.orders, ...services.slice(0, services.indexOf(loops[0]) + 1).map(id => text[id]), text.orders]
    : []

  function toggle(service: Service) {
    playSound()
    setRedirected(current => current.includes(service)
      ? current.filter(item => item !== service)
      : [...current, service])
  }

  return (
    <section id="dependency-demo" aria-labelledby="dependency-heading">
      <h2 id="dependency-heading" className="font-display text-2xl font-medium tracking-tight text-pretty text-foreground">
        {text.title}
      </h2>
      <p id="dependency-help" className="mt-1.5 text-pretty">{text.instructions}</p>
      <div className="mt-4 overflow-hidden rounded-xl border">
        <div className={styles.map} role="group" aria-labelledby="dependency-heading" aria-describedby="dependency-help">
          <div className={styles.row}>
            <div className={styles.node}>
              <ServiceIcon name="orders" />
              {text.orders}
            </div>
            {services.map(service => {
              const active = redirected.includes(service)
              return (
                <button key={service} type="button" role="switch" aria-checked={active}
                  aria-label={`${text.route} ${text[service]}`}
                  onClick={() => toggle(service)} className={styles.node}>
                  <ServiceIcon name={service} />
                  {text[service]}
                  <span aria-hidden className={styles.switch} />
                </button>
              )
            })}
          </div>
          <div aria-hidden className={styles.routes}>
            {services.map(service => (
              <div key={service} data-service={service} data-redirected={redirected.includes(service)}>
                <span className={styles.back} />
                <span className={styles.detour} />
              </div>
            ))}
          </div>
          <div className={styles.details}>
            <ServiceIcon name="details" />
            {text.details}
          </div>
        </div>
        <div className="relative px-3 py-3 text-sm sm:px-5">
          <div role="status" aria-atomic="true">
            <p className="flex min-h-8 items-center gap-2 pr-28 font-semibold text-foreground">
              {loops.length
                ? <FiCornerLeftUp aria-hidden className="shrink-0 text-orange-700 dark:text-orange-300" />
                : <FiCheckCircle aria-hidden className="shrink-0 text-teal-700 dark:text-teal-300" />}
              {text.loops[loops.length]}
            </p>
            {loops.length ? (
              <p className="flex flex-wrap items-baseline gap-x-3 text-pretty">
                <span className="text-xs">{text.shortest}</span>
                <span className="font-medium text-foreground">{shortest.join(' → ')}</span>
              </p>
            ) : <p className="text-pretty">{text.resolved}</p>}
          </div>
          <button type="button"
            className="text-action absolute top-2 right-3 min-h-10 disabled:cursor-default disabled:opacity-50 sm:right-5"
            disabled={!redirected.length} onClick={() => { playSound(); setRedirected([]) }}>
            <FiRefreshCcw aria-hidden />{text.reset}
          </button>
        </div>
      </div>
    </section>
  )
}
