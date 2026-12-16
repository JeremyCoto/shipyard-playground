"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"
import { type Slot, writeSlot } from "@/lib/storage"

// Same-tab writes announce themselves; other tabs are heard through the "storage" event.
const CHANGE_EVENT = "focus:storage"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(CHANGE_EVENT, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function parse<T>(slot: Slot<T>, raw: string | null): T {
  if (raw === null) return slot.fallback
  try {
    const value: unknown = JSON.parse(raw)
    return slot.isValid(value) ? value : slot.fallback
  } catch {
    return slot.fallback
  }
}

/**
 * A value kept in localStorage. `ready` is false while rendering on the server and during
 * hydration, so the page shows its loading state instead of a flash of empty data.
 */
export function usePersistentState<T>(slot: Slot<T>) {
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(slot.key),
    () => undefined,
  )
  const value = useMemo(() => (raw === undefined ? slot.fallback : parse(slot, raw)), [raw, slot])

  const update = useCallback(
    (next: (previous: T) => T) => {
      const saved = writeSlot(window.localStorage, slot, next(parse(slot, readRaw(slot.key))))
      if (saved) window.dispatchEvent(new Event(CHANGE_EVENT))
      return saved
    },
    [slot],
  )

  return { value, update, ready: raw !== undefined }
}
