'use client'
import { useCallback, useRef } from 'react'

type SoundType = 'correct' | 'incorrect' | 'levelup' | 'badge' | 'click' | 'streak'

function getSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true
  return localStorage.getItem('lingostar_sound') !== 'false'
}

export function useSound() {
  const ctx = useRef<AudioContext | null>(null)

  const getCtx = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null
    if (!ctx.current) {
      ctx.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    return ctx.current
  }, [])

  const play = useCallback((type: SoundType) => {
    if (!getSoundEnabled()) return
    const ac = getCtx()
    if (!ac) return

    const now = ac.currentTime
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.connect(gain)
    gain.connect(ac.destination)

    switch (type) {
      case 'correct': {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(523, now)
        osc.frequency.setValueAtTime(659, now + 0.1)
        osc.frequency.setValueAtTime(784, now + 0.2)
        gain.gain.setValueAtTime(0.3, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
        osc.start(now)
        osc.stop(now + 0.4)
        break
      }
      case 'incorrect': {
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(300, now)
        osc.frequency.setValueAtTime(200, now + 0.15)
        gain.gain.setValueAtTime(0.2, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3)
        osc.start(now)
        osc.stop(now + 0.3)
        break
      }
      case 'levelup': {
        const freqs = [523, 659, 784, 1047]
        freqs.forEach((f, i) => {
          const o2 = ac.createOscillator()
          const g2 = ac.createGain()
          o2.connect(g2)
          g2.connect(ac.destination)
          o2.type = 'sine'
          o2.frequency.setValueAtTime(f, now + i * 0.12)
          g2.gain.setValueAtTime(0.25, now + i * 0.12)
          g2.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.25)
          o2.start(now + i * 0.12)
          o2.stop(now + i * 0.12 + 0.25)
        })
        osc.disconnect()
        return
      }
      case 'badge': {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(880, now)
        osc.frequency.setValueAtTime(1047, now + 0.1)
        osc.frequency.setValueAtTime(1319, now + 0.2)
        gain.gain.setValueAtTime(0.3, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
        osc.start(now)
        osc.stop(now + 0.5)
        break
      }
      case 'streak': {
        const streakFreqs = [523, 659, 784, 880, 1047]
        streakFreqs.forEach((f, i) => {
          const o2 = ac.createOscillator()
          const g2 = ac.createGain()
          o2.connect(g2)
          g2.connect(ac.destination)
          o2.type = 'sine'
          o2.frequency.setValueAtTime(f, now + i * 0.08)
          g2.gain.setValueAtTime(0.2, now + i * 0.08)
          g2.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.15)
          o2.start(now + i * 0.08)
          o2.stop(now + i * 0.08 + 0.15)
        })
        osc.disconnect()
        return
      }
      case 'click': {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(440, now)
        gain.gain.setValueAtTime(0.1, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
        osc.start(now)
        osc.stop(now + 0.05)
        break
      }
    }
  }, [getCtx])

  return { play }
}
