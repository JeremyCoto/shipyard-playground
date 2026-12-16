"use client"

import { useId, useState, type SubmitEvent } from "react"
import { cleanTitle, MAX_TITLE_LENGTH, type Task } from "@/lib/tasks"

interface TaskPanelProps {
  tasks: readonly Task[]
  ready: boolean
  onAdd: (title: string) => void
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export function TaskPanel({ tasks, ready, onAdd, onToggle, onRemove }: TaskPanelProps) {
  const [draft, setDraft] = useState("")
  const inputId = useId()
  const open = tasks.filter((t) => !t.done).length

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (cleanTitle(draft) === null) return
    onAdd(draft)
    setDraft("")
  }

  return (
    <section
      aria-labelledby="tasks-title"
      className="flex flex-col gap-4 rounded-xl border border-line bg-panel p-6"
    >
      <div className="flex items-baseline justify-between">
        <h2 id="tasks-title" className="text-lg font-semibold">
          Today&apos;s tasks
        </h2>
        <span className="text-sm text-muted tabular-nums">{ready ? `${open} open` : null}</span>
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <label htmlFor={inputId} className="sr-only">
          New task
        </label>
        <input
          id={inputId}
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value)
          }}
          maxLength={MAX_TITLE_LENGTH}
          placeholder="What needs doing?"
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-canvas px-3 text-sm placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={cleanTitle(draft) === null}
          className="h-11 rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add
        </button>
      </form>

      {!ready ? (
        <p className="py-6 text-center text-sm text-muted" aria-busy="true">
          Loading your tasks…
        </p>
      ) : tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">
          No tasks yet. Add the first thing you want to get done today.
        </p>
      ) : (
        <ul className="flex flex-col divide-y divide-line">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-3 py-2">
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.done}
                onChange={() => {
                  onToggle(task.id)
                }}
                className="size-5 shrink-0 accent-done"
              />
              <label
                htmlFor={`task-${task.id}`}
                className={`min-w-0 flex-1 py-2 text-sm break-words ${task.done ? "text-muted line-through" : ""}`}
              >
                {task.title}
              </label>
              <button
                type="button"
                onClick={() => {
                  onRemove(task.id)
                }}
                aria-label={`Remove "${task.title}"`}
                className="h-11 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-line hover:text-ink"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
