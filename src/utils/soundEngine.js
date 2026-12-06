// Lightweight generative Web Audio sub-bass & ambient harmonic synthesizer

class SoundEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.filter = null
    this.osc1 = null
    this.osc2 = null
    this.isPlaying = false
  }

  init() {
    if (this.ctx) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    this.ctx = new AudioCtx()
    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.value = 0

    this.filter = this.ctx.createBiquadFilter()
    this.filter.type = 'lowpass'
    this.filter.frequency.value = 180
    this.filter.Q.value = 2.5

    // Warm 55Hz sub + 110Hz harmonic
    this.osc1 = this.ctx.createOscillator()
    this.osc1.type = 'sine'
    this.osc1.frequency.value = 55

    this.osc2 = this.ctx.createOscillator()
    this.osc2.type = 'triangle'
    this.osc2.frequency.value = 110

    const osc2Gain = this.ctx.createGain()
    osc2Gain.gain.value = 0.28

    this.osc1.connect(this.filter)
    this.osc2.connect(osc2Gain)
    osc2Gain.connect(this.filter)
    this.filter.connect(this.masterGain)
    this.masterGain.connect(this.ctx.destination)

    this.osc1.start()
    this.osc2.start()
  }

  async start() {
    this.init()
    if (!this.ctx || !this.masterGain) return false
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume()
    }
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setTargetAtTime(0.09, now, 0.35)
    this.isPlaying = true
    return true
  }

  stop() {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setTargetAtTime(0, now, 0.25)
    this.isPlaying = false
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop()
      return false
    }
    return this.start()
  }

  setBreatheIntensity(active) {
    if (!this.ctx || !this.filter || !this.masterGain || !this.isPlaying) return
    const now = this.ctx.currentTime
    this.filter.frequency.setTargetAtTime(active ? 420 : 180, now, 0.25)
    this.masterGain.gain.setTargetAtTime(active ? 0.16 : 0.09, now, 0.25)
  }
}

export const soundEngine = new SoundEngine()
