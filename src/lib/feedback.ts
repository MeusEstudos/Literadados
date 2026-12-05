/** Feedback sensorial: som de papel virando (sintetizado, funciona offline) e vibração leve. */
let ctx: AudioContext | null = null
let soundOn = true
let hapticsOn = true

export function configureFeedback(opts: { sound: boolean; haptics: boolean }) {
  soundOn = opts.sound
  hapticsOn = opts.haptics
}

function audio(): AudioContext | null {
  if (!soundOn) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

/** Ruído filtrado com envelope: lembra uma folha de papel deslizando. */
export function pageFlipSound() {
  const ac = audio()
  if (!ac) return
  const dur = 0.32
  const buffer = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length
    const env = Math.sin(Math.PI * Math.min(1, t * 1.6)) * (1 - t) ** 1.5
    data[i] = (Math.random() * 2 - 1) * env
  }
  const src = ac.createBufferSource()
  src.buffer = buffer
  const band = ac.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.setValueAtTime(1800, ac.currentTime)
  band.frequency.exponentialRampToValueAtTime(3800, ac.currentTime + dur)
  band.Q.value = 0.7
  const gain = ac.createGain()
  gain.gain.value = 0.22
  src.connect(band).connect(gain).connect(ac.destination)
  src.start()
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  const ac = audio()
  if (!ac) return
  const o = ac.createOscillator()
  const g = ac.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, ac.currentTime + start)
  g.gain.exponentialRampToValueAtTime(vol, ac.currentTime + start + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur)
  o.connect(g).connect(ac.destination)
  o.start(ac.currentTime + start)
  o.stop(ac.currentTime + start + dur + 0.05)
}

export function successSound() {
  tone(523.25, 0, 0.18)
  tone(659.25, 0.12, 0.18)
  tone(783.99, 0.24, 0.32)
}

export function errorSound() {
  tone(220, 0, 0.2, 'triangle', 0.1)
}

export function tapSound() {
  tone(880, 0, 0.06, 'sine', 0.05)
}

export function vibrate(pattern: number | number[] = 12) {
  if (!hapticsOn) return
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* sem suporte */
  }
}
