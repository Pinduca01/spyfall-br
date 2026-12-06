import { useEffect, useState } from 'react'
import { getPack } from '../lib/locations'

interface LocationBoardProps {
  packId: number
  storageKey: string
}

export function LocationBoard({ packId, storageKey }: LocationBoardProps) {
  const pack = getPack(packId)
  const [struck, setStruck] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (!raw) return new Set()
      return new Set(JSON.parse(raw) as string[])
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify([...struck]))
  }, [struck, storageKey])

  function toggle(id: string) {
    setStruck((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function clearAll() {
    setStruck(new Set())
  }

  return (
    <div className="panel animate-in p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display text-lg font-800">Possíveis locais</h2>
        <button type="button" className="text-xs text-[var(--muted)] hover:text-[var(--ink)]" onClick={clearAll}>
          Limpar marcas
        </button>
      </div>
      <p className="mb-3 text-xs text-[var(--muted)]">
        Toque para riscar locais que você acha que não são. Cada celular guarda suas próprias marcas.
      </p>
      <ul className="grid grid-cols-2 gap-2">
        {pack.locations.map((loc) => {
          const isStruck = struck.has(loc.id)
          return (
            <li key={loc.id}>
              <button
                type="button"
                onClick={() => toggle(loc.id)}
                className={`w-full rounded-xl border border-[var(--line)] px-3 py-2.5 text-left text-sm transition ${
                  isStruck ? 'struck bg-black/20' : 'bg-black/10 hover:bg-black/25'
                }`}
              >
                {loc.name}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
