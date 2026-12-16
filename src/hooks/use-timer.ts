"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { initialTimer, timerStep, type TimerAction, type TimerState } from "@/lib/timer"

const TICK_MS = 250

/** The pomodoro countdown; calls `onFocusFinished` once each time a focus session ends. */
export function useTimer(onFocusFinished: (endedAt: number) => void) {
  const [timer, setTimer] = useState<TimerState>(initialTimer)
  const [now, setNow] = useState(0)
  const current = useRef(timer)
  const finished = useRef(onFocusFinished)

  useEffect(() => {
    finished.current = onFocusFinished
  }, [onFocusFinished])

  const apply = useCallback((action: TimerAction) => {
    const step = timerStep(current.current, action)
    current.current = step.state
    setTimer(step.state)
    setNow(action.now)
    if (step.finishedFocusAt !== null) finished.current(step.finishedFocusAt)
  }, [])

  useEffect(() => {
    if (timer.status !== "running") return
    const id = window.setInterval(() => {
      apply({ type: "tick", now: Date.now() })
    }, TICK_MS)
    return () => {
      window.clearInterval(id)
    }
  }, [timer.status, apply])

  return {
    timer,
    now,
    start: () => {
      apply({ type: "start", now: Date.now() })
    },
    pause: () => {
      apply({ type: "pause", now: Date.now() })
    },
  }
}
