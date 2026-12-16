import { describe, expect, it } from "vitest"
import { dayKey, formatClock, isSameDay } from "./time"

describe("formatClock", () => {
  it("shows minutes and seconds, rounding up", () => {
    expect(formatClock(25 * 60_000)).toBe("25:00")
    expect(formatClock(61_001)).toBe("01:02")
    expect(formatClock(0)).toBe("00:00")
    expect(formatClock(-5)).toBe("00:00")
  })
})

describe("days", () => {
  it("compares local calendar days", () => {
    const late = new Date(2026, 0, 5, 23, 59).getTime()
    const early = new Date(2026, 0, 6, 0, 1).getTime()
    expect(dayKey(late)).toBe("2026-01-05")
    expect(isSameDay(late, early)).toBe(false)
    expect(isSameDay(early, early + 1000)).toBe(true)
  })
})
