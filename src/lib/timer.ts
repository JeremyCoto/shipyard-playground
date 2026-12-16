import { MINUTE_MS } from "./time"

export const FOCUS_MS = 25 * MINUTE_MS
export const BREAK_MS = 5 * MINUTE_MS

export type TimerMode = "focus" | "break"

/**
 * A countdown kept as an end time while it runs, so it stays exact however often it is ticked
 * and survives the tab sleeping.
 */
export type TimerState =
  | { readonly mode: TimerMode; readonly status: "idle" | "paused"; readonly remainingMs: number }
  | { readonly mode: TimerMode; readonly status: "running"; readonly endsAt: number }

export type TimerAction =
  { type: "start"; now: number } | { type: "pause"; now: number } | { type: "tick"; now: number }

export const initialTimer: TimerState = { mode: "focus", status: "idle", remainingMs: FOCUS_MS }

export function durationOf(mode: TimerMode): number {
  return mode === "focus" ? FOCUS_MS : BREAK_MS
}

export function remainingMs(state: TimerState, now: number): number {
  return state.status === "running" ? Math.max(0, state.endsAt - now) : state.remainingMs
}

/** What a tick produced: the next state, and the focus session it finished, if any. */
export interface TimerStep {
  readonly state: TimerState
  readonly finishedFocusAt: number | null
}

export function timerStep(state: TimerState, action: TimerAction): TimerStep {
  switch (action.type) {
    case "start":
      if (state.status === "running") return { state, finishedFocusAt: null }
      return {
        state: { mode: state.mode, status: "running", endsAt: action.now + state.remainingMs },
        finishedFocusAt: null,
      }
    case "pause":
      if (state.status !== "running") return { state, finishedFocusAt: null }
      return {
        state: { mode: state.mode, status: "paused", remainingMs: remainingMs(state, action.now) },
        finishedFocusAt: null,
      }
    case "tick": {
      if (state.status !== "running" || action.now < state.endsAt) {
        return { state, finishedFocusAt: null }
      }
      // A finished focus session is followed by a break, and a break by the next focus session.
      const next: TimerMode = state.mode === "focus" ? "break" : "focus"
      return {
        state: { mode: next, status: "idle", remainingMs: durationOf(next) },
        finishedFocusAt: state.mode === "focus" ? state.endsAt : null,
      }
    }
  }
}
