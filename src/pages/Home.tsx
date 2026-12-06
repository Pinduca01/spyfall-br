import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { PACK_BRASIL } from '../lib/locations'

export function Home() {
  return (
    <Layout showHome={false}>
      <section className="animate-in flex flex-1 flex-col justify-center gap-6 pb-8">
        <div className="text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[var(--muted)]">Jogo de festa</p>
          <h1 className="font-display text-5xl font-900 leading-none tracking-tight">
            Spyfall <span className="text-[var(--accent)]">BR</span>
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-[var(--muted)]">
            Um de vocês é o espião. Os outros conhecem o local secreto. Perguntem, blefem e descubram quem está mentindo —
            100% offline, sem conta e sem servidor.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/criar" className="btn btn-primary animate-glow text-lg">
            Criar sala
          </Link>
          <Link to="/entrar" className="btn btn-ghost text-lg">
            Entrar com código
          </Link>
          <Link to="/passar-celular" className="btn btn-spy text-lg">
            Modo um celular
          </Link>
        </div>

        <div className="panel space-y-3 p-4 text-sm text-[var(--muted)]">
          <p className="font-display text-base font-800 text-[var(--ink)]">Como funciona</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>O anfitrião cria a sala e compartilha o código ou QR.</li>
            <li>Cada um abre o link e escolhe seu número de jogador.</li>
            <li>Todos com o mesmo código veem a mesma distribuição — sem internet depois de carregar.</li>
            <li>Façam perguntas até o tempo acabar. Quem achar o espião (ou o local) vence!</li>
          </ol>
          <p>
            Pacote atual: <strong className="text-[var(--ink)]">{PACK_BRASIL.name}</strong> ·{' '}
            {PACK_BRASIL.locations.length} locais
          </p>
          <Link to="/locais" className="inline-block text-[var(--accent)] underline-offset-2 hover:underline">
            Ver lista de locais
          </Link>
        </div>
      </section>
    </Layout>
  )
}
