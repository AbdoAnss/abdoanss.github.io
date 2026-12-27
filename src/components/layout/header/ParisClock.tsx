'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function ParisClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    function updateClock() {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/Paris',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
        setTime(formatter.format(new Date()))
      } catch {
        setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
      }
    }

    updateClock()
    const interval = setInterval(updateClock, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span
      className={cn(
        'text-xs font-mono text-muted-foreground select-none',
        className
      )}
      title="Current local time in Paris, France (CET/CEST)"
    >
      Paris, FR · {time ?? '--:--'}
    </span>
  )
}
