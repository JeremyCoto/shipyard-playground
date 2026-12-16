import type { TodayStats } from "@/lib/stats"

interface StatsStripProps {
  stats: TodayStats
  ready: boolean
}

const ITEMS = [
  { key: "tasksDone", label: "Done today" },
  { key: "tasksOpen", label: "Still open" },
  { key: "focusSessions", label: "Focus sessions" },
  { key: "focusMinutes", label: "Minutes focused" },
] as const

export function StatsStrip({ stats, ready }: StatsStripProps) {
  return (
    <section aria-labelledby="stats-title">
      <h2 id="stats-title" className="sr-only">
        Today
      </h2>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.key} className="flex flex-col gap-1 bg-panel px-4 py-3">
            <dt className="text-xs text-muted">{item.label}</dt>
            <dd className="font-mono text-2xl tabular-nums" aria-busy={!ready}>
              {ready ? stats[item.key] : "–"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
