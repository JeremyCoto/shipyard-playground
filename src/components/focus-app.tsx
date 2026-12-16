"use client"

import { useCallback, useState } from "react"
import { useClock } from "@/hooks/use-clock"
import { usePersistentState } from "@/hooks/use-persistent-state"
import { useTimer } from "@/hooks/use-timer"
import { SESSIONS_SLOT, TASKS_SLOT } from "@/lib/slots"
import { sessionAt, todayStats } from "@/lib/stats"
import { tasksReducer, type TaskAction } from "@/lib/tasks"
import { StatsStrip } from "./stats-strip"
import { TaskPanel } from "./task-panel"
import { TimerPanel } from "./timer-panel"

function newId(): string {
  return crypto.randomUUID()
}

export function FocusApp() {
  const tasks = usePersistentState(TASKS_SLOT)
  const sessions = usePersistentState(SESSIONS_SLOT)
  const [saveFailed, setSaveFailed] = useState(false)

  const { update: updateTasks } = tasks
  const { update: updateSessions } = sessions

  const dispatchTask = useCallback(
    (action: TaskAction) => {
      setSaveFailed(!updateTasks((previous) => [...tasksReducer(previous, action)]))
    },
    [updateTasks],
  )

  const recordFocus = useCallback(
    (endedAt: number) => {
      setSaveFailed(!updateSessions((previous) => [...previous, sessionAt(endedAt)]))
    },
    [updateSessions],
  )

  const { timer, now, start, pause } = useTimer(recordFocus)
  const clock = useClock()
  const ready = tasks.ready && sessions.ready && clock > 0
  const stats = todayStats(tasks.value, sessions.value, Math.max(clock, now))

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Focus</h1>
        <p className="text-muted">Plan today, then work through it one session at a time.</p>
      </header>

      {saveFailed ? (
        <p role="alert" className="rounded-lg border border-rest/40 bg-rest/10 px-4 py-3 text-sm">
          This browser is not saving changes, so they will be lost on reload.
        </p>
      ) : null}

      <StatsStrip stats={stats} ready={ready} />

      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <TimerPanel timer={timer} now={now} onStart={start} onPause={pause} />
        <TaskPanel
          tasks={tasks.value}
          ready={tasks.ready}
          onAdd={(title) => {
            dispatchTask({ type: "add", id: newId(), title, now: Date.now() })
          }}
          onToggle={(id) => {
            dispatchTask({ type: "toggle", id, now: Date.now() })
          }}
          onRemove={(id) => {
            dispatchTask({ type: "remove", id })
          }}
        />
      </div>
    </main>
  )
}
