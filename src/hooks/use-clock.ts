"use client"

import { useEffect, useState } from "react"

const CLOCK_MS = 30_000

/** The current time, refreshed every 30 s so "today" turns over at midnight; 0 until mounted. */
export function useClock(): number {
  const [now, setNow] = useState(0)
  useEffect(() => {
    const update = () => {
      setNow(Date.now())
    }
    const frame = window.requestAnimationFrame(update)
    const id = window.setInterval(update, CLOCK_MS)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearInterval(id)
    }
  }, [])
  return now
}
