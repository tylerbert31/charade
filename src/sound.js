let ctx

// Browsers only allow sound after a tap, so call this from a click handler.
export function unlockSound() {
  const Audio = window.AudioContext || window.webkitAudioContext
  if (!Audio) return
  ctx ??= new Audio()
  ctx.resume?.()
}

function beep(freq, at, length, type = 'square', volume = 0.15) {
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const t = ctx.currentTime + at
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + length)
}

export const tick = () => beep(880, 0, 0.08, 'sine', 0.25)

export function buzzer() {
  beep(330, 0, 0.3)
  beep(330, 0.35, 0.3)
  beep(220, 0.7, 0.8)
  navigator.vibrate?.([300, 100, 300, 100, 600])
}
