/**
 * Versioned localStorage slots. Anything unreadable (bad JSON, wrong shape, storage blocked)
 * falls back to the default instead of breaking the page.
 */
export interface Slot<T> {
  readonly key: string
  readonly fallback: T
  readonly isValid: (value: unknown) => value is T
}

export function readSlot<T>(storage: Storage, slot: Slot<T>): T {
  try {
    const raw = storage.getItem(slot.key)
    if (raw === null) return slot.fallback
    const parsed: unknown = JSON.parse(raw)
    return slot.isValid(parsed) ? parsed : slot.fallback
  } catch {
    return slot.fallback
  }
}

/** Returns false when the browser refuses to store (private mode, quota). */
export function writeSlot<T>(storage: Storage, slot: Slot<T>, value: T): boolean {
  try {
    storage.setItem(slot.key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function arrayOf<T>(isItem: (value: unknown) => value is T) {
  return (value: unknown): value is T[] => Array.isArray(value) && value.every(isItem)
}
