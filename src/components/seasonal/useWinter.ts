'use client'

import { useEffect, useState } from 'react'

const season = {
  enabled: true,
  showToggle: false,
  start: Date.parse('2026-12-22T00:00:00+03:00'),
  end: Date.parse('2027-01-15T00:00:00+03:00'),
}
const storagePrefName = 'winter-2027-disabled'

export function useWinter() {
  const [available, setAvailable] = useState(false)
  const [disabled, setDisabled] = useState(false)
  useEffect(() => {
    if (!season.enabled) return
    if (season.showToggle) try { setDisabled(localStorage.getItem(storagePrefName) === '1') } catch {}
    function check() {
      const now = Date.now()
      setAvailable(now >= season.start && now < season.end)
    }
    check()
    const timer = window.setInterval(check, 60000)
    return () => clearInterval(timer)
  }, [])
  function toggle() {
    setDisabled(!disabled)
    try { localStorage.setItem(storagePrefName, disabled ? '0' : '1') } catch {}
  }
  return { available: season.showToggle && available, active: available && !disabled, toggle }
}
