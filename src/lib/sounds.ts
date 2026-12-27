'use client'

let pop: HTMLAudioElement | undefined
let muted = false

export function setMuted(value: boolean) {
  muted = value
  if (muted) pop?.pause()
}

export function playSound() {
  if (muted) return
  pop ??= new Audio('/sounds/pop.mp3')
  pop.currentTime = 0
  // Some browsers restrict playback even after keyboard interactions.
  void pop.play().catch(() => {})
}
