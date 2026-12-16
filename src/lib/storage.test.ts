import { describe, expect, it, vi } from "vitest"
import { arrayOf, readSlot, writeSlot, type Slot } from "./storage"

const isNumber = (value: unknown): value is number => typeof value === "number"
const SLOT: Slot<number[]> = { key: "test:numbers", fallback: [], isValid: arrayOf(isNumber) }

describe("storage slots", () => {
  it("round-trips a value", () => {
    expect(writeSlot(localStorage, SLOT, [1, 2])).toBe(true)
    expect(readSlot(localStorage, SLOT)).toEqual([1, 2])
  })

  it("falls back when nothing, bad JSON or the wrong shape is stored", () => {
    expect(readSlot(localStorage, SLOT)).toEqual([])
    localStorage.setItem(SLOT.key, "{not json")
    expect(readSlot(localStorage, SLOT)).toEqual([])
    localStorage.setItem(SLOT.key, JSON.stringify(["a"]))
    expect(readSlot(localStorage, SLOT)).toEqual([])
  })

  it("reports a refused write instead of throwing", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("quota", "QuotaExceededError")
    })
    expect(writeSlot(localStorage, SLOT, [1])).toBe(false)
  })
})
