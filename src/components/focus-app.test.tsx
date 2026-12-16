import { act, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"
import { TASKS_SLOT } from "@/lib/slots"
import { FOCUS_MS } from "@/lib/timer"
import { FocusApp } from "./focus-app"

const stat = (label: string) => screen.getByText(label).nextElementSibling?.textContent

describe("tasks", () => {
  it("adds, completes and removes a task, and keeps it across reloads", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<FocusApp />)
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Add" })).toBeDisabled()

    await user.type(screen.getByLabelText("New task"), "  Draft the release notes {Enter}")
    expect(screen.getByLabelText("Draft the release notes")).not.toBeChecked()
    expect(screen.getByLabelText("New task")).toHaveValue("")
    expect(stat("Still open")).toBe("1")

    await user.click(screen.getByLabelText("Draft the release notes"))
    expect(screen.getByLabelText("Draft the release notes")).toBeChecked()
    expect(stat("Done today")).toBe("1")

    unmount()
    render(<FocusApp />)
    expect(screen.getByLabelText("Draft the release notes")).toBeChecked()

    await user.click(screen.getByRole("button", { name: 'Remove "Draft the release notes"' }))
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument()
  })

  it("starts clean when stored data is corrupt", () => {
    localStorage.setItem(TASKS_SLOT.key, '[{"id":1}]')
    render(<FocusApp />)
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument()
  })

  it("warns when the browser refuses to save", async () => {
    const user = userEvent.setup()
    render(<FocusApp />)
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("quota", "QuotaExceededError")
    })
    await user.type(screen.getByLabelText("New task"), "Anything{Enter}")
    expect(screen.getByRole("alert")).toHaveTextContent("not saving changes")
  })
})

describe("timer", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it("counts down, pauses, resumes and records a finished focus session", () => {
    vi.useFakeTimers({ now: new Date(2026, 11, 16, 9) })
    render(<FocusApp />)
    const timer = screen.getByRole("timer")
    expect(timer).toHaveTextContent("25:00")

    act(() => {
      screen.getByRole("button", { name: "Start focus" }).click()
    })
    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(timer).toHaveTextContent("24:00")

    act(() => {
      screen.getByRole("button", { name: "Pause" }).click()
    })
    act(() => {
      vi.advanceTimersByTime(120_000)
    })
    expect(timer).toHaveTextContent("24:00")

    act(() => {
      screen.getByRole("button", { name: "Resume" }).click()
    })
    act(() => {
      vi.advanceTimersByTime(FOCUS_MS)
    })
    expect(within(screen.getByRole("region", { name: "Timer" })).getByText(/Break/)).toBeVisible()
    expect(timer).toHaveTextContent("05:00")
    expect(stat("Focus sessions")).toBe("1")
    expect(stat("Minutes focused")).toBe("25")
    expect(screen.getByRole("button", { name: "Start break" })).toBeInTheDocument()
  })
})
