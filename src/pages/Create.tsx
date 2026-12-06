import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { MAX_PLAYERS, MIN_PLAYERS } from '../lib/encode'
import { createRoom } from '../lib/game'

const DEFAULT_MINUTES = 8

export function Create() {
  const navigate = useNavigate()
  const [players, setPlayers] = useState(6)
  const [minutes, setMinutes] = useState(DEFAULT_MINUTES)

  function handleCreate() {
    const round = createRoom(players)
    const params = new URLSearchParams({
      host: '1',
      t: String(minutes * 60),
    })
    navigate(`/sala/${round.code}?${params}`)
  }

  return (
    <Layout>
      <section className="animate-in space-y-5">
        <div>
          <h1 className="font-display text-3xl font-900">Criar sala</h1>
          <p className="mt-1 text-[var(--muted)]">
            Gera um código curto com a seed da rodada. Todo mundo calcula o mesmo resultado no próprio celular.
          </p>
        </div>

        <div className="panel space-y-5 p-5">
          <label className="block space-y-2">
            <span className="text-sm text-[var(--muted)]">Número de jogadores</span>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={MIN_PLAYERS}
                max={MAX_PLAYERS}
                value={players}
                onChange={(e) => setPlayers(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
              <span className="font-display w-8 text-center text-2xl font-900 text-[var(--accent)]">{players}</span>
            </div>
          </label>

          <label className="block space-y-2">
            <span className="text-sm text-[var(--muted)]">Duração do timer (minutos)</span>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={1}
                max={20}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
              <span className="font-display w-8 text-center text-2xl font-900">{minutes}</span>
            </div>
          </label>
        </div>

        <button type="button" className="btn btn-primary w-full text-lg" onClick={handleCreate}>
          Gerar código
        </button>
      </section>
    </Layout>
  )
}
