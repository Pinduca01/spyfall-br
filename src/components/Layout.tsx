import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export function Layout({ children, showHome = true }: { children: ReactNode; showHome?: boolean }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-10 pt-5">
      <header className="mb-5 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-900 tracking-tight text-[var(--accent)]">
          Spyfall <span className="text-[var(--ink)]">BR</span>
        </Link>
        {showHome && (
          <Link to="/" className="text-sm text-[var(--muted)] hover:text-[var(--ink)]">
            Início
          </Link>
        )}
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  )
}
