'use client'

import { useEffect, useState } from 'react'
import { FiCheck, FiLink } from 'react-icons/fi'
import { playSound } from '@/lib/sounds'
import { getDictionary, type Locale } from '@/lib/i18n'

export function CopyLink({ href, title, locale }: { href: string; title: string; locale: Locale }) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null)
  const lab = getDictionary(locale).lab

  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setResult(null), 2200)
    return () => clearTimeout(timer)
  }, [result])

  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.href).href)
      playSound()
      setResult('copied')
    } catch {
      setResult('failed')
    }
  }

  return (
    <div className="relative">
      <button type="button" aria-label={lab.copy + ' · ' + title} title={lab.copy}
        onClick={copy} className="grid size-10 cursor-pointer place-items-center rounded-lg hover:bg-muted hover:text-foreground">
        {result === 'copied' ? <FiCheck className="text-emerald-600" /> : <FiLink />}
      </button>
      <span role="status" className="absolute right-0 bottom-full z-10 w-max max-w-48 rounded-md bg-foreground px-2 py-1 text-xs text-background empty:hidden">
        {result && lab[result]}
      </span>
    </div>
  )
}
