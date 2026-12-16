import type { Task } from "./tasks"
import { isSameDay, MINUTE_MS } from "./time"
import { FOCUS_MS } from "./timer"

/** A finished focus session, recorded when its countdown reaches zero. */
export interface FocusSession {
  readonly endedAt: number
  readonly minutes: number
}

export interface TodayStats {
  readonly tasksDone: number
  readonly tasksOpen: number
  readonly focusSessions: number
  readonly focusMinutes: number
}

export function sessionAt(endedAt: number): FocusSession {
  return { endedAt, minutes: FOCUS_MS / MINUTE_MS }
}

export function todayStats(
  tasks: readonly Task[],
  sessions: readonly FocusSession[],
  now: number,
): TodayStats {
  const today = sessions.filter((s) => isSameDay(s.endedAt, now))
  return {
    tasksDone: tasks.filter((t) => t.doneAt !== null && isSameDay(t.doneAt, now)).length,
    tasksOpen: tasks.filter((t) => !t.done).length,
    focusSessions: today.length,
    focusMinutes: today.reduce((sum, s) => sum + s.minutes, 0),
  }
}

export function isFocusSession(value: unknown): value is FocusSession {
  if (typeof value !== "object" || value === null) return false
  const v = value as Record<string, unknown>
  return typeof v.endedAt === "number" && typeof v.minutes === "number"
}
