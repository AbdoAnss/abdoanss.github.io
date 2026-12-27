'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { getDictionary, type Locale } from '@/lib/i18n'

export function Mascot({ locale }: { locale: Locale }) {
  const { pet } = getDictionary(locale).nav
  const [pets, setPets] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => setVisible(false), 1800)
    return () => clearTimeout(timer)
  }, [pets, visible])

  return (
    <div className="relative shrink-0">
      <button type="button" title={pet} aria-label={pet}
        className="block cursor-pointer motion-safe:transition-transform motion-safe:hover:-rotate-6"
        onClick={() => {
          setPets((n) => n + 1)
          setVisible(true)
        }}
        onBlur={() => setVisible(false)}
        onKeyDown={(event) => { if (event.key === 'Escape') setVisible(false) }}
      >
        <span key={pets} className={pets ? 'cat-hop block' : 'block'}>
          <Image src="/art/cat.webp" width={38} height={38} alt="" loading="eager" />
          {visible && <svg aria-hidden viewBox="0 0 9 8" className="cat-heart absolute -top-2 -right-1 w-4 fill-rose-500">
            <path d="M1 0h3v1h1V0h3v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1Z" />
          </svg>}
        </span>
      </button>
    </div>
  )
}
