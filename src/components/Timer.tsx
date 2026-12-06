import { useEffect, useRef, useState } from 'react'

interface TimerProps {
  durationSec: number
  running: boolean
  onExpire?: () => void
}

function format(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function Timer({ durationSec, running, onExpire }: TimerProps) {
  const [left, setLeft] = useState(durationSec)
  const expired = useRef(false)

  useEffect(() => {
    setLeft(durationSec)
    expired.current = false
  }, [durationSec])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((prev) => {
        if (prev <= 1) {
          if (!expired.current) {
            expired.current = true
            onExpire?.()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, onExpire])

  const urgent = left <= 60
  const pct = durationSec > 0 ? (left / durationSec) * 100 : 0

  return (
    <div className="panel animate-in p-4">
      <div className="mb-2 flex items-end justify-between">
        <span className="text-sm text-[var(--muted)]">Tempo da rodada</span>
        <span
          className={`font-display text-3xl font-900 tabular-nums ${urgent ? 'animate-tick text-[var(--accent-hot)]' : 'text-[var(--accent)]'}`}
        >
          {format(left)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-black/30">
        <div
          className="h-full rounded-full transition-[width] duration-1000 ease-linear"
          style={{
            width: `${pct}%`,
            background: urgent
              ? 'linear-gradient(90deg, #ef4444, #f97316)'
              : 'linear-gradient(90deg, #f5c542, #34d399)',
          }}
        />
      </div>
    </div>
  )
}
