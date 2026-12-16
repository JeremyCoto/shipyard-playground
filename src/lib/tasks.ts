export const MAX_TITLE_LENGTH = 120

export interface Task {
  readonly id: string
  readonly title: string
  readonly done: boolean
  readonly createdAt: number
  readonly doneAt: number | null
}

export type TaskAction =
  | { type: "add"; id: string; title: string; now: number }
  | { type: "toggle"; id: string; now: number }
  | { type: "remove"; id: string }

/** A title as it will be stored, or null when nothing is left after trimming. */
export function cleanTitle(raw: string): string | null {
  const title = raw.replace(/\s+/g, " ").trim().slice(0, MAX_TITLE_LENGTH)
  return title === "" ? null : title
}

export function tasksReducer(tasks: readonly Task[], action: TaskAction): readonly Task[] {
  switch (action.type) {
    case "add": {
      const title = cleanTitle(action.title)
      if (title === null) return tasks
      return [...tasks, { id: action.id, title, done: false, createdAt: action.now, doneAt: null }]
    }
    case "toggle":
      return tasks.map((task) =>
        task.id === action.id
          ? { ...task, done: !task.done, doneAt: task.done ? null : action.now }
          : task,
      )
    case "remove":
      return tasks.filter((task) => task.id !== action.id)
  }
}

export function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.id === "string" &&
    typeof v.title === "string" &&
    typeof v.done === "boolean" &&
    typeof v.createdAt === "number" &&
    (v.doneAt === null || typeof v.doneAt === "number")
  )
}
