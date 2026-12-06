import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { LocationBoard } from '../components/LocationBoard'
import { RoleCard } from '../components/RoleCard'
import { SharePanel } from '../components/SharePanel'
import { Timer } from '../components/Timer'
import { advanceRound, assignmentFor, formatCode, joinFromCode } from '../lib/game'

export function Room() {
  const { code: rawCode = '' } = useParams()
  const [search, setSearch] = useSearchParams()
  const navigate = useNavigate()

  const isHost = search.get('host') === '1'
  const durationSec = Number(search.get('t') || 480)
  const playerParam = search.get('p')

  const [timerRunning, setTimerRunning] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [timerMsg, setTimerMsg] = useState<string | null>(null)

  const round = useMemo(() => {
    try {
      return joinFromCode(rawCode)
    } catch {
      return null
    }
  }, [rawCode])

  const playerIndex = playerParam ? Number(playerParam) : null
  const assignment =
    round && playerIndex && playerIndex >= 1 && playerIndex <= round.playerCount
      ? assignmentFor(round, playerIndex)
      : null

  function pickPlayer(n: number) {
    setRevealed(false)
    const next = new URLSearchParams(search)
    next.set('p', String(n))
    setSearch(next, { replace: true })
  }

  function novaRodada() {
    if (!round) return
    const next = advanceRound(round)
    const params = new URLSearchParams()
    if (isHost) params.set('host', '1')
    params.set('t', String(durationSec))
    navigate(`/sala/${next.code}?${params.toString()}`)
    setTimerRunning(false)
    setRevealed(false)
  }

  if (!round) {
    return (
      <Layout>
        <div className="panel animate-in space-y-3 p-5 text-center">
          <p className="font-display text-xl font-800">Código inválido</p>
          <p className="text-sm text-[var(--muted)]">Confira o código com o anfitrião e tente de novo.</p>
          <Link to="/entrar" className="btn btn-primary">
            Digitar código
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <section className="space-y-4">
        <div className="animate-in flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--muted)]">Sala</p>
            <h1 className="font-display text-2xl font-900 tracking-wide text-[var(--accent)]">
              {formatCode(round.code)}
            </h1>
            <p className="text-sm text-[var(--muted)]">{round.playerCount} jogadores</p>
          </div>
          {isHost && (
            <button type="button" className="btn btn-danger text-sm" onClick={novaRodada}>
              Nova rodada
            </button>
          )}
        </div>

        {isHost && <SharePanel code={round.code} />}

        {!assignment ? (
          <div className="panel animate-in space-y-3 p-5">
            <h2 className="font-display text-lg font-800">Quem é você?</h2>
            <p className="text-sm text-[var(--muted)]">
              Combinem os números (1 a {round.playerCount}). Cada um escolhe um número diferente.
            </p>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: round.playerCount }, (_, i) => i + 1).map((n) => (
                <button key={n} type="button" className="btn btn-ghost" onClick={() => pickPlayer(n)}>
                  {n}
                </button>
              ))}
            </div>
            </div>
        ) : (
          <>
            <RoleCard
              assignment={assignment}
              revealed={revealed}
              onToggle={() => setRevealed((v) => !v)}
            />
            <button
              type="button"
              className="btn btn-ghost w-full text-sm"
              onClick={() => {
                setRevealed(false)
                const next = new URLSearchParams(search)
                next.delete('p')
                setSearch(next, { replace: true })
              }}
            >
              Trocar de jogador
            </button>
          </>
        )}

        <Timer
          durationSec={Number.isFinite(durationSec) && durationSec > 0 ? durationSec : 480}
          running={timerRunning}
          onExpire={() => setTimerMsg('Tempo esgotado! Hora de acusar.')}
        />
        {timerMsg && <p className="text-center text-sm text-[var(--accent-hot)]">{timerMsg}</p>}
        <div className="flex gap-2">
          <button
            type="button"
            className="btn btn-primary flex-1"
            onClick={() => {
              setTimerMsg(null)
              setTimerRunning(true)
            }}
            disabled={timerRunning}
          >
            Iniciar timer
          </button>
          <button type="button" className="btn btn-ghost flex-1" onClick={() => setTimerRunning(false)}>
            Pausar
          </button>
        </div>

        <LocationBoard packId={round.packId} storageKey={`struck:${round.code}`} />

        {!isHost && (
          <p className="text-center text-xs text-[var(--muted)]">
            Peça ao anfitrião para tocar em <strong className="text-[var(--ink)]">Nova rodada</strong> e compartilhar o
            novo código.
          </p>
        )}
      </section>
    </Layout>
  )
}
