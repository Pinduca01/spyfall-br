import { Layout } from '../components/Layout'
import { PACK_BRASIL } from '../lib/locations'

export function Locations() {
  return (
    <Layout>
      <section className="animate-in space-y-4">
        <div>
          <h1 className="font-display text-3xl font-900">Locais</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Pacote {PACK_BRASIL.name}: {PACK_BRASIL.locations.length} lugares com papéis brasileiros. O espião não vê o
            local — só a lista geral na partida.
          </p>
        </div>
        <ul className="space-y-3">
          {PACK_BRASIL.locations.map((loc) => (
            <li key={loc.id} className="panel p-4">
              <h2 className="font-display text-lg font-800 text-[var(--accent)]">{loc.name}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{loc.roles.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  )
}
