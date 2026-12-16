import { describe, expect, it } from "vitest"
import { BREAK_MS, FOCUS_MS, initialTimer, remainingMs, timerStep, type TimerState } from "./timer"

const T0 = 1_000_000

describe("timerStep", () => {
  it("starts a focus session that ends a full session later", () => {
    const { state } = timerStep(initialTimer, { type: "start", now: T0 })
    expect(state).toEqual({ mode: "focus", status: "running", endsAt: T0 + FOCUS_MS })
    expect(remainingMs(state, T0 + 60_000)).toBe(FOCUS_MS - 60_000)
  })

  it("pauses with the time left and resumes from it", () => {
    const running = timerStep(initialTimer, { type: "start", now: T0 }).state
    const paused = timerStep(running, { type: "pause", now: T0 + 10_000 }).state
    expect(paused).toEqual({ mode: "focus", status: "paused", remainingMs: FOCUS_MS - 10_000 })
    const resumed = timerStep(paused, { type: "start", now: T0 + 50_000 }).state
    expect(remainingMs(resumed, T0 + 50_000)).toBe(FOCUS_MS - 10_000)
  })

  it("ignores start while running and pause or tick while stopped", () => {
    const running = timerStep(initialTimer, { type: "start", now: T0 }).state
    expect(timerStep(running, { type: "start", now: T0 + 5 }).state).toBe(running)
    expect(timerStep(initialTimer, { type: "pause", now: T0 }).state).toBe(initialTimer)
    expect(timerStep(initialTimer, { type: "tick", now: T0 }).state).toBe(initialTimer)
  })

  it("keeps running until the end time", () => {
    const running = timerStep(initialTimer, { type: "start", now: T0 }).state
    expect(timerStep(running, { type: "tick", now: T0 + FOCUS_MS - 1 })).toEqual({
      state: running,
      finishedFocusAt: null,
    })
  })

  it("ends a focus session into a break and reports when it ended", () => {
    const running = timerStep(initialTimer, { type: "start", now: T0 }).state
    // The tab slept: the tick arrives late, the session still ended on time.
    const step = timerStep(running, { type: "tick", now: T0 + FOCUS_MS + 90_000 })
    expect(step).toEqual({
      state: { mode: "break", status: "idle", remainingMs: BREAK_MS },
      finishedFocusAt: T0 + FOCUS_MS,
    })
  })

  it("ends a break into the next focus session without recording it", () => {
    const onBreak: TimerState = { mode: "break", status: "running", endsAt: T0 }
    expect(timerStep(onBreak, { type: "tick", now: T0 })).toEqual({
      state: { mode: "focus", status: "idle", remainingMs: FOCUS_MS },
      finishedFocusAt: null,
    })
  })

  it("never reports negative time left", () => {
    const running: TimerState = { mode: "focus", status: "running", endsAt: T0 }
    expect(remainingMs(running, T0 + 5_000)).toBe(0)
  })
})
