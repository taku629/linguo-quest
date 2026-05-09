'use client'
import { useState, useEffect } from 'react'

const KEY = 'lingostar_onboarded'

export function useOnboarding() {
  const [done, setDone] = useState(true)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setDone(localStorage.getItem(KEY) === 'true')
    setLoaded(true)
  }, [])

  const completeOnboarding = () => {
    localStorage.setItem(KEY, 'true')
    setDone(true)
  }

  return { onboardingDone: done, loaded, completeOnboarding }
}
