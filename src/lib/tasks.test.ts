import { describe, expect, it } from "vitest"
import { cleanTitle, isTask, MAX_TITLE_LENGTH, tasksReducer, type Task } from "./tasks"

const NOW = Date.UTC(2026, 11, 16, 15)

describe("cleanTitle", () => {
  it("collapses whitespace and trims", () => {
    expect(cleanTitle("  write   the\n report ")).toBe("write the report")
  })
  it("refuses an empty title", () => {
    expect(cleanTitle("   ")).toBeNull()
  })
  it("caps the length", () => {
    expect(cleanTitle("a".repeat(MAX_TITLE_LENGTH + 10))).toHaveLength(MAX_TITLE_LENGTH)
  })
})

describe("tasksReducer", () => {
  const added = tasksReducer([], { type: "add", id: "a", title: " Plan the week ", now: NOW })

  it("adds a cleaned, open task", () => {
    expect(added).toEqual([
      { id: "a", title: "Plan the week", done: false, createdAt: NOW, doneAt: null },
    ])
  })

  it("ignores a blank task", () => {
    expect(tasksReducer(added, { type: "add", id: "b", title: " ", now: NOW })).toBe(added)
  })

  it("marks a task done with its time, and open again", () => {
    const done = tasksReducer(added, { type: "toggle", id: "a", now: NOW + 1 })
    expect(done[0]).toMatchObject({ done: true, doneAt: NOW + 1 })
    expect(tasksReducer(done, { type: "toggle", id: "a", now: NOW + 2 })[0]).toMatchObject({
      done: false,
      doneAt: null,
    })
  })

  it("leaves other tasks untouched and never mutates", () => {
    const two = tasksReducer(added, { type: "add", id: "b", title: "Call Ana", now: NOW })
    const toggled = tasksReducer(two, { type: "toggle", id: "b", now: NOW })
    expect(toggled[0]).toBe(two[0])
    expect(two[1]?.done).toBe(false)
  })

  it("removes a task", () => {
    expect(tasksReducer(added, { type: "remove", id: "a" })).toEqual([])
  })
})

describe("isTask", () => {
  const task: Task = { id: "a", title: "x", done: false, createdAt: 1, doneAt: null }
  it("accepts a stored task", () => {
    expect(isTask(task)).toBe(true)
    expect(isTask({ ...task, doneAt: 2 })).toBe(true)
  })
  it("rejects anything else", () => {
    expect(isTask(null)).toBe(false)
    expect(isTask("task")).toBe(false)
    expect(isTask({ ...task, done: "no" })).toBe(false)
    expect(isTask({ ...task, doneAt: "later" })).toBe(false)
  })
})
