import { describe, expect, it } from "vitest"
import { isFocusSession, sessionAt, todayStats } from "./stats"
import type { Task } from "./tasks"

const NOON = new Date(2026, 11, 16, 12).getTime()
const YESTERDAY = new Date(2026, 11, 15, 12).getTime()

const task = (id: string, doneAt: number | null): Task => ({
  id,
  title: id,
  done: doneAt !== null,
  createdAt: YESTERDAY,
  doneAt,
})

describe("todayStats", () => {
  it("counts only what happened today, and every open task", () => {
    const tasks = [task("a", NOON), task("b", YESTERDAY), task("c", null), task("d", null)]
    const sessions = [sessionAt(NOON - 3_600_000), sessionAt(NOON), sessionAt(YESTERDAY)]
    expect(todayStats(tasks, sessions, NOON)).toEqual({
      tasksDone: 1,
      tasksOpen: 2,
      focusSessions: 2,
      focusMinutes: 50,
    })
  })

  it("starts the day at zero", () => {
    expect(todayStats([], [], NOON)).toEqual({
      tasksDone: 0,
      tasksOpen: 0,
      focusSessions: 0,
      focusMinutes: 0,
    })
  })
})

describe("isFocusSession", () => {
  it("accepts a stored session and rejects anything else", () => {
    expect(isFocusSession(sessionAt(NOON))).toBe(true)
    expect(isFocusSession({ endedAt: "noon", minutes: 25 })).toBe(false)
    expect(isFocusSession(null)).toBe(false)
  })
})
