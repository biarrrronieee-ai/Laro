class SoundEngine {
  private context: AudioContext | null = null
  enabled = true

  private getContext() {
    if (!this.context) this.context = new AudioContext()
    return this.context
  }

  unlock() {
    if (this.context?.state === 'suspended') void this.context.resume()
  }

  private tone(freq: number, duration: number, volume = 0.05, type: OscillatorType = 'sine') {
    if (!this.enabled) return
    const ctx = this.getContext()
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    oscillator.type = type
    oscillator.frequency.setValueAtTime(freq, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    oscillator.connect(gain)
    gain.connect(ctx.destination)
    oscillator.start()
    oscillator.stop(ctx.currentTime + duration)
  }

  coin() { this.tone(880, 0.08, 0.035, 'triangle'); window.setTimeout(() => this.tone(1320, 0.1, 0.025, 'triangle'), 45) }
  rustle() { this.tone(180, 0.12, 0.018, 'sawtooth') }
  chime() { this.tone(660, 0.16, 0.04); window.setTimeout(() => this.tone(990, 0.24, 0.03), 70) }
  buzzer() { this.tone(110, 0.24, 0.06, 'square') }
  pack() { this.tone(320, 0.08, 0.035, 'triangle') }
}

export const soundEngine = new SoundEngine()
