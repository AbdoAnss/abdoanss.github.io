'use client'

import { useEffect, useState } from 'react'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { playSound, setMuted } from '@/lib/sounds'

export function SoundToggle({ label }: { label: string }) {
  const [enabled, setEnabled] = useState(true)

  useEffect(() => {
    try {
      const muted = localStorage.getItem('sound') === 'off'
      setMuted(muted)
      setEnabled(!muted)
    } catch {}
  }, [])

  function toggle() {
    setMuted(enabled)
    setEnabled(!enabled)
    try {
      localStorage.setItem('sound', enabled ? 'off' : 'on')
    } catch {}
    if (!enabled) playSound()
  }

  return (
    <button type="button" aria-label={label} title={label} aria-pressed={enabled} onClick={toggle}
      className="grid size-8 cursor-pointer place-items-center rounded text-foreground hover:bg-muted active:scale-95">
      {enabled ? <FiVolume2 className="size-4" /> : <FiVolumeX className="size-4" />}
    </button>
  )
}
