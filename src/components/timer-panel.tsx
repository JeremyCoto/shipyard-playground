import { formatClock, MINUTE_MS } from "@/lib/time"
import { durationOf, remainingMs, type TimerState } from "@/lib/timer"

interface TimerPanelProps {
  timer: TimerState
  now: number
  onStart: () => void
  onPause: () => void
}

const BUTTON =
  "inline-flex h-11 min-w-28 items-center justify-center rounded-lg px-5 text-sm font-medium transition-colors"

export function TimerPanel({ timer, now, onStart, onPause }: TimerPanelProps) {
  const left = remainingMs(timer, now)
  const total = durationOf(timer.mode)
  const progress = 1 - left / total
  const isFocus = timer.mode === "focus"
  const running = timer.status === "running"

  return (
    <section
      aria-labelledby="timer-title"
      className="flex flex-col items-center gap-6 rounded-xl border border-line bg-panel p-6"
    >
      <div className="flex w-full items-center justify-between">
        <h2 id="timer-title" className="text-lg font-semibold">
          Timer
        </h2>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${isFocus ? "bg-accent/15 text-accent" : "bg-rest/15 text-rest"}`}
        >
          {isFocus ? `Focus · ${total / MINUTE_MS} min` : `Break · ${total / MINUTE_MS} min`}
        </span>
      </div>

      <p
        role="timer"
        aria-label={`${isFocus ? "Focus" : "Break"} time left`}
        className="font-mono text-7xl tabular-nums tracking-tight"
      >
        {formatClock(left)}
      </p>

      <div
        role="progressbar"
        aria-label="Session progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="h-1.5 w-full overflow-hidden rounded-full bg-line"
      >
        <div
          className={`h-full rounded-full ${isFocus ? "bg-accent" : "bg-rest"}`}
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {running ? (
        <button
          type="button"
          onClick={onPause}
          className={`${BUTTON} border border-line hover:bg-line`}
        >
          Pause
        </button>
      ) : (
        <button
          type="button"
          onClick={onStart}
          className={`${BUTTON} bg-accent text-accent-ink hover:bg-accent/90`}
        >
          {timer.status === "paused" ? "Resume" : isFocus ? "Start focus" : "Start break"}
        </button>
      )}
    </section>
  )
}
