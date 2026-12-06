import type { PlayerAssignment } from '../lib/game'
import { SPY_LABEL } from '../lib/game'

interface RoleCardProps {
  assignment: PlayerAssignment
  revealed: boolean
  onToggle?: () => void
}

export function RoleCard({ assignment, revealed, onToggle }: RoleCardProps) {
  if (!revealed) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className="panel animate-glow animate-in flex min-h-48 w-full flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <span className="font-display text-5xl">🕵️</span>
        <span className="font-display text-xl font-800">Toque para revelar</span>
        <span className="text-sm text-[var(--muted)]">Jogador {assignment.playerIndex}</span>
      </button>
    )
  }

  if (assignment.isSpy) {
    return (
      <div
        className="panel animate-in flex min-h-48 w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-violet-900/50 to-[var(--bg-panel)] p-6 text-center"
        style={{ borderColor: 'var(--spy)' }}
      >
        <span className="text-5xl">🕶️</span>
        <p className="font-display text-2xl font-900 text-[var(--spy)]">{SPY_LABEL}</p>
        <p className="max-w-xs text-sm text-[var(--muted)]">
          Descubra o local sem se entregar. Ou acuse alguém antes que descubram você.
        </p>
        {onToggle && (
          <button type="button" className="btn btn-ghost mt-2 text-sm" onClick={onToggle}>
            Esconder
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="panel animate-in flex min-h-48 w-full flex-col items-center justify-center gap-2 p-6 text-center">
      <span className="text-5xl">📍</span>
      <p className="text-sm uppercase tracking-wider text-[var(--muted)]">Local</p>
      <p className="font-display text-3xl font-900 text-[var(--accent)]">{assignment.locationName}</p>
      <p className="mt-2 text-sm uppercase tracking-wider text-[var(--muted)]">Seu papel</p>
      <p className="font-display text-xl font-800">{assignment.role}</p>
      {onToggle && (
        <button type="button" className="btn btn-ghost mt-2 text-sm" onClick={onToggle}>
          Esconder
        </button>
      )}
    </div>
  )
}
