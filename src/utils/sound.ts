let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  }
  return audioContext
}

export function playStageUpgradeSound() {
  try {
    const ctx = getAudioContext()
    if (ctx.state === "suspended") {
      ctx.resume()
    }

    const now = ctx.currentTime

    const notes = [523.25, 659.25, 783.99, 1046.50]

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.setValueAtTime(freq, now + i * 0.12)

      gain.gain.setValueAtTime(0, now + i * 0.12)
      gain.gain.linearRampToValueAtTime(0.3, now + i * 0.12 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.5)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + i * 0.12)
      osc.stop(now + i * 0.12 + 0.5)
    })

    setTimeout(() => {
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()

      osc2.type = "triangle"
      osc2.frequency.setValueAtTime(783.99, now + 0.6)
      osc2.frequency.exponentialRampToValueAtTime(1567.98, now + 0.9)

      gain2.gain.setValueAtTime(0, now + 0.6)
      gain2.gain.linearRampToValueAtTime(0.25, now + 0.62)
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2)

      osc2.connect(gain2)
      gain2.connect(ctx.destination)

      osc2.start(now + 0.6)
      osc2.stop(now + 1.2)
    }, 0)

    return true
  } catch (e) {
    console.warn("Audio playback failed:", e)
    return false
  }
}

export function playMilestoneNotifySound() {
  try {
    const ctx = getAudioContext()
    if (ctx.state === "suspended") {
      ctx.resume()
    }

    const now = ctx.currentTime

    const notes = [659.25, 523.25]

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = "sine"
      osc.frequency.setValueAtTime(freq, now + i * 0.15)

      gain.gain.setValueAtTime(0, now + i * 0.15)
      gain.gain.linearRampToValueAtTime(0.2, now + i * 0.15 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.3)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + i * 0.15)
      osc.stop(now + i * 0.15 + 0.3)
    })

    return true
  } catch (e) {
    console.warn("Audio playback failed:", e)
    return false
  }
}
