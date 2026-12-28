'use client'

import { useEffect, useState } from 'react'
import { FiPlay, FiRefreshCcw } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'
import type { Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { ServiceIcon } from '../graph/ServiceIcon'
import { checkoutText } from './content'
import { Device } from './Device'
import styles from './CheckoutDemo.module.css'

// Initial quantities and prices from product-service/src/main/resources/data.sql.
const products = {
  laptop: { stock: 10, price: 1299.99 },
  monitor: { stock: 0, price: 299.99 },
}

type Product = keyof typeof products
type Phase = 'ready' | 'price' | 'stock' | 'done'

export function CheckoutDemo({ locale }: { locale: Locale }) {
  const text = checkoutText[locale]
  const [product, setProduct] = useState<Product>('laptop')
  const [phase, setPhase] = useState<Phase>('ready')
  const [grpc, setGrpc] = useState(500)
  const [kafka, setKafka] = useState(1500)
  const { stock, price } = products[product]
  const available = stock > 0
  const running = phase === 'price' || phase === 'stock'
  const result = available ? 'PROCESSING' : 'FAILED'
  const status = phase === 'done' ? result : phase === 'stock' ? 'CREATED' : '—'
  const remaining = phase === 'done' && available ? stock - 1 : stock
  const message = phase === 'done' ? (available ? text.success : text.failed) : text[phase]

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(
      () => setPhase(phase === 'price' ? 'stock' : 'done'),
      phase === 'price' ? grpc : kafka,
    )
    return () => window.clearTimeout(timer)
  }, [phase, running, grpc, kafka])

  return (
    <section id="checkout-demo" aria-labelledby="checkout-title">
      <h2 id="checkout-title" className="font-display text-2xl font-medium tracking-tight text-pretty text-foreground">
        {text.title}
      </h2>
      <p className="mt-1.5 text-pretty">{text.intro}</p>
      <div className={styles.demo} data-phase={phase}>
        <fieldset className="grid grid-cols-2 gap-2 p-3 sm:p-4">
          <legend className="sr-only">{text.product}</legend>
          {(['laptop', 'monitor'] as const).map(id => (
            <label key={id} className={styles.choice}>
              <input type="radio" name="product" value={id} checked={id === product}
                onChange={() => { playSound(); setProduct(id); setPhase('ready') }} />
              <Device laptop={id === 'laptop'} />
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold">{text[id]}</span>
                <span className="text-xs text-muted-foreground">{text.inStock(id === product ? remaining : products[id].stock)}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <div className={styles.diagram}>
          <div className={styles.service}>
            <ServiceIcon name="orders" />
            {text.orders}
            <span className="font-mono text-xs" data-status={status}>{status}</span>
          </div>
          <div aria-hidden className="grid gap-4 [container-type:inline-size]">
            <div className={styles.channel} data-active={phase === 'price'} style={{ animationDuration: grpc + 'ms' }}>
              gRPC
            </div>
            <div className={styles.channel} data-active={phase === 'stock'} style={{ animationDuration: kafka + 'ms' }}>
              Kafka
            </div>
          </div>
          <div className={styles.service}>
            <Device laptop={product === 'laptop'} />
            {text.products}
            <span className="text-xs font-normal text-muted-foreground">{text.inStock(remaining)}</span>
          </div>
        </div>

        <div className="space-y-4 p-3 sm:p-5">
          <div className="grid gap-x-7 gap-y-1 sm:grid-cols-2">
            {([
              ['grpc', grpc, setGrpc],
              ['kafka', kafka, setKafka],
            ] as const).map(([id, delay, setDelay]) => (
              <div key={id} className={styles.control}>
                <label htmlFor={id + '-delay'}>{text[id]}</label>
                <span className="font-mono text-xs">{delay} ms</span>
                <input id={id + '-delay'} type="range" min="100" max="2500" step="100"
                  value={delay} aria-valuetext={delay + ' ms'}
                  onChange={event => { setDelay(event.target.valueAsNumber); setPhase('ready') }} />
              </div>
            ))}
          </div>

          <div aria-live="polite">
            <div className="flex justify-between gap-2 text-xs [&_strong]:whitespace-nowrap max-xs:[&_strong]:block">
              <span>{text.response} <strong>{grpc} ms</strong></span>
              <span className="text-right">{text.decision} <strong>{grpc + kafka} ms</strong></span>
            </div>
            <div className={styles.timeline} aria-hidden>
              <span style={{ flex: grpc, animationDuration: grpc + 'ms' }} />
              <span style={{ flex: kafka, animationDuration: kafka + 'ms' }} />
            </div>
          </div>

          <div className="flex flex-col gap-3 xs:flex-row xs:items-center xs:gap-5">
            <Button type="button" className="h-10 min-w-36 rounded-lg px-4" disabled={running}
              onClick={() => { playSound(); setPhase('price') }}>
              {phase === 'done' ? <FiRefreshCcw aria-hidden /> : <FiPlay aria-hidden />}
              {running ? text.running : phase === 'done' ? text.replay : text.run}
            </Button>
            <p role="status" aria-atomic="true" className="min-h-15 text-pretty text-muted-foreground sm:min-h-10">
              {phase === 'stock' || phase === 'done' ? (
                <span className="mr-1.5 font-mono text-xs font-medium text-foreground">
                  {status} · {price.toLocaleString(locale, { style: 'currency', currency: 'EUR' })}
                </span>
              ) : null}
              {message}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-pretty"><strong>{text.simulation}.</strong> {text.timing}</p>
    </section>
  )
}
