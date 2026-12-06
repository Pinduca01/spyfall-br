import { useMemo, useState } from 'react'
import { Layout } from '../components/Layout'
import { LocationBoard } from '../components/LocationBoard'
import { RoleCard } from '../components/RoleCard'
import { Timer } from '../components/Timer'
import { MAX_PLAYERS, MIN_PLAYERS } from '../lib/encode'
import { advanceRound, assignmentFor, createRoom, type RoundState } from '../lib/game'

type Phase = 'setup' | 'pass' | 'reveal' | 'play'

export function PassPhone() {
  const [players, setPlayers] = useState(6)
  const [minutes, setMinutes] = useState(8)
  const [round, setRound] = useState<RoundState | null>(null)
  const [phase, setPhase] = useState<Phase>('setup')
  const [cursor, setCursor] = useState(1)
  const [timerRunning, setTimerRunning] = useState(false)

  const assignment = useMemo(() => {
    if (!round) return null
    return assignmentFor(round, cursor)
  }, [round, cursor])

  function start() {
    setRound(createRoom(players))
    setCursor(1)
    setPhase('pass')
    setTimerRunning(false)
  }

  function afterReveal() {
    if (!round) return
    if (cursor >= round.playerCount) {
      setPhase('play')
      return
    }
    setCursor((c) => c + 1)
    setPhase('pass')
  }

  function novaRodada() {
    if (!round) return
    setRound(advanceRound(round))
    setCursor(1)
    setPhase('pass')
    setTimerRunning(false)
  }

  return (
    <Layout>
      <section className="space-y-4">
        <div>
          <h1 className="font-display text-3xl font-900">Modo um celular</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Passem o telefone. Cada jogador vê o papel, esconde, e entrega para o próximo.
          </p>
        </div>

        {phase === 'setup' && (
          <div className="panel animate-in space-y-5 p-5">
            <label className="block space-y-2">
              <span className="text-sm text-[var(--muted)]">Jogadores</span>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={MIN_PLAYERS}
                  max={MAX_PLAYERS}
                  value={players}
                  onChange={(e) => setPlayers(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
                <span className="font-display text-2xl font-900 text-[var(--accent)]">{players}</span>
              </div>
            </label>
            <label className="block space-y-2">
              <span className="text-sm text-[var(--muted)]">Timer (min)</span>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={minutes}
                  onChange={(e) => setMinutes(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
                <span className="font-display text-2xl font-900">{minutes}</span>
              </div>
            </label>
            <button type="button" className="btn btn-primary w-full" onClick={start}>
              Começar
            </button>
          </div>
        )}

        {phase === 'pass' && assignment && (
          <div className="panel animate-in space-y-4 p-6 text-center">
            <p className="text-sm text-[var(--muted)]">Passe o celular para</p>
            <p className="font-display text-4xl font-900 text-[var(--accent)]">Jogador {cursor}</p>
            <button type="button" className="btn btn-primary w-full" onClick={() => setPhase('reveal')}>
              Estou pronto — revelar
            </button>
          </div>
        )}

        {phase === 'reveal' && assignment && (
          <div className="space-y-3">
            <RoleCard assignment={assignment} revealed />
            <button type="button" className="btn btn-danger w-full" onClick={afterReveal}>
              Esconder e passar
            </button>
          </div>
        )}

        {phase === 'play' && round && (
          <div className="space-y-4">
            <div className="panel animate-in p-5 text-center">
              <p className="font-display text-2xl font-900">Todo mundo viu!</p>
              <p className="mt-1 text-sm text-[var(--muted)]">Iniciem as perguntas. Boa sorte.</p>
            </div>
            <Timer durationSec={minutes * 60} running={timerRunning} />
            <div className="flex gap-2">
              <button
                type="button"
                className="btn btn-primary flex-1"
                disabled={timerRunning}
                onClick={() => setTimerRunning(true)}
              >
                Iniciar timer
              </button>
              <button type="button" className="btn btn-ghost flex-1" onClick={() => setTimerRunning(false)}>
                Pausar
              </button>
            </div>
            <LocationBoard packId={round.packId} storageKey={`struck:pass:${round.code}`} />
            <button type="button" className="btn btn-danger w-full" onClick={novaRodada}>
              Nova rodada
            </button>
            <button type="button" className="btn btn-ghost w-full" onClick={() => setPhase('setup')}>
              Voltar ao setup
            </button>
          </div>
        )}
      </section>
    </Layout>
  )
}
