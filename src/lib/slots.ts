import { isFocusSession, type FocusSession } from "./stats"
import { arrayOf, type Slot } from "./storage"
import { isTask, type Task } from "./tasks"

export const TASKS_SLOT: Slot<Task[]> = {
  key: "focus:v1:tasks",
  fallback: [],
  isValid: arrayOf(isTask),
}

export const SESSIONS_SLOT: Slot<FocusSession[]> = {
  key: "focus:v1:sessions",
  fallback: [],
  isValid: arrayOf(isFocusSession),
}
