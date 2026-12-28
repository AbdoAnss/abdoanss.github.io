'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FiArrowUpRight, FiCode, FiEdit3 } from 'react-icons/fi'
import { SiNextdotjs, SiPostgresql, SiPrisma } from 'react-icons/si'
import type { Locale } from '@/lib/i18n'
import { playSound } from '@/lib/sounds'
import { storeText } from './content'
import styles from './StoreArchitecture.module.css'

// Pin the links to the implementation shown in the diagram so the line ranges stay valid.
const revision = 'bdf6e991bcb5657edb186d54351c086045747a27'
const tables = ['Cart', 'Order', 'OrderItem', 'Product', 'Review'] as const
const actions = ['signIn', 'checkout', 'payment', 'review'] as const
type Action = typeof actions[number]
const flows: Record<Action, {
  screen: 'shop' | 'admin'
  handler: string
  writes: (typeof tables[number])[]
  source: string
}> = {
  signIn: {
    screen: 'shop', handler: 'NextAuth · jwt()', writes: ['Cart'],
    source: 'auth.ts#L90-L113',
  },
  checkout: {
    screen: 'shop', handler: 'createOrder()', writes: ['Cart', 'Order', 'OrderItem'],
    source: 'lib/actions/order.actions.ts#L16-L102',
  },
  payment: {
    screen: 'admin', handler: 'updateOrderToPaid()', writes: ['Order', 'Product'],
    source: 'lib/actions/order.actions.ts#L120-L164',
  },
  review: {
    screen: 'shop', handler: 'createUpdateReview()', writes: ['Product', 'Review'],
    source: 'lib/actions/review.actions.ts#L11-L85',
  },
}

export function StoreArchitecture({ locale, repository }: { locale: Locale; repository: string }) {
  const t = storeText[locale]
  const [action, setAction] = useState<Action>('checkout')
  const flow = flows[action]
  const [, heading, description] = t[action]

  return (
    <section id="store-demo" aria-labelledby="store-heading">
      <h2 id="store-heading" className="font-display text-2xl font-medium tracking-tight text-foreground">{t.title}</h2>
      <p className="mt-1.5 text-pretty">{t.intro}</p>
      <div className={styles.explorer}>
        <fieldset className={styles.choices}>
          <legend className="sr-only">{t.title}</legend>
          {actions.map(key => (
            <label key={key}>
              <input type="radio" name="store-action" className="sr-only" checked={action === key}
                onChange={() => { setAction(key); playSound() }} />
              {t[key][0]}
            </label>
          ))}
        </fieldset>
        <div className={styles.diagram} aria-hidden>
          <div className={styles.screens}>
            {(['shop', 'admin'] as const).map(screen => (
              <div key={screen} data-active={flow.screen === screen}>
                <Image src={screen === 'shop' ? '/art/aseds-store.webp' : '/art/portfolio.webp'}
                  alt="" width={36} height={36} />
                {t[screen]}
              </div>
            ))}
          </div>
          <div className={styles.server}>
            <span className={styles.brand}><SiNextdotjs /> Next.js</span>
            <code key={action}>{flow.handler}</code>
          </div>
          <div className={styles.bridge}><span><SiPrisma />Prisma</span></div>
          <div className={styles.database}>
            <span className={styles.brand}><SiPostgresql className="text-primary" />PostgreSQL</span>
            <div className={styles.tables}>
              {tables.map(table => (
                <span key={table} data-active={flow.writes.includes(table)}>
                  {flow.writes.includes(table) && <FiEdit3 />}{table}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="px-4 py-4 sm:px-5">
          <div role="status" aria-atomic="true">
            <span className="sr-only">{t[flow.screen]}. Next.js, {flow.handler}. Prisma, PostgreSQL. {t.writes} {flow.writes.join(', ')}.</span>
            <h3 className="font-semibold text-foreground">{heading}</h3>
            <p className="mt-1 text-pretty">{description}</p>
          </div>
          <a href={`${repository}/blob/${revision}/${flow.source}`} className="text-action mt-2 text-primary">
            <FiCode aria-hidden />{t.code}<FiArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
