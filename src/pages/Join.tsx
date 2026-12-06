import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { normalizeCode } from '../lib/encode'
import { joinFromCode } from '../lib/game'

export function Join() {
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      const round = joinFromCode(normalizeCode(code))
      navigate(`/sala/${round.code}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Código inválido')
    }
  }

  return (
    <Layout>
      <section className="animate-in space-y-5">
        <div>
          <h1 className="font-display text-3xl font-900">Entrar na sala</h1>
          <p className="mt-1 text-[var(--muted)]">Digite o código de 9 caracteres que o anfitrião compartilhou.</p>
        </div>

        <form className="panel space-y-4 p-5" onSubmit={handleSubmit}>
          <label className="block space-y-2">
            <span className="text-sm text-[var(--muted)]">Código</span>
            <input
              className="field font-display text-center text-2xl font-800 tracking-[0.2em] uppercase"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ABC-DEF-GHJ"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              inputMode="text"
              required
            />
          </label>
          {error && <p className="text-sm text-[var(--accent-hot)]">{error}</p>}
          <button type="submit" className="btn btn-primary w-full">
            Entrar
          </button>
        </form>
      </section>
    </Layout>
  )
}
