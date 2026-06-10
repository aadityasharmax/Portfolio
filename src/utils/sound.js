// Tiny Web Audio synth — no audio files needed. The context is created
// lazily on the first play, which always happens inside a user gesture.
let ctx

function audioContext() {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)()
  return ctx
}

function tone({ freq, dur = 0.08, type = 'sine', gain = 0.05, delay = 0, slide }) {
  try {
    const c = audioContext()
    // The browser suspends contexts created outside a user gesture;
    // resume on every play so the first sound never bricks the rest.
    if (c.state === 'suspended') c.resume()
    const t = c.currentTime + delay
    const osc = c.createOscillator()
    const g = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t + dur)
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(g)
    g.connect(c.destination)
    osc.start(t)
    osc.stop(t + dur + 0.02)
  } catch {
    // Audio blocked or unsupported — stay silent.
  }
}

export const playClick = () => tone({ freq: 520, dur: 0.07, type: 'triangle', gain: 0.08, slide: 360 })

export const playKey = () => tone({ freq: 600 + Math.random() * 280, dur: 0.035, type: 'square', gain: 0.03 })

export const playChime = () => {
  tone({ freq: 660, dur: 0.16, type: 'sine', gain: 0.1 })
  tone({ freq: 990, dur: 0.22, type: 'sine', gain: 0.1, delay: 0.1 })
}
