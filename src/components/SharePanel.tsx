import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { formatCode, shareUrl } from '../lib/game'

interface SharePanelProps {
  code: string
}

export function SharePanel({ code }: SharePanelProps) {
  const url = shareUrl(code)
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)

  async function copy(text: string, kind: 'code' | 'link') {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      // fallback silencioso
    }
  }

  async function nativeShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Spyfall BR',
          text: `Entre na sala ${formatCode(code)}`,
          url,
        })
      } catch {
        /* cancelado */
      }
    } else {
      copy(url, 'link')
    }
  }

  return (
    <div className="panel animate-in space-y-4 p-5">
      <div className="text-center">
        <p className="text-sm text-[var(--muted)]">Código da sala</p>
        <p className="font-display mt-1 text-3xl font-900 tracking-widest text-[var(--accent)]">
          {formatCode(code)}
        </p>
      </div>

      <div className="mx-auto w-fit rounded-2xl bg-white p-3">
        <QRCodeSVG value={url} size={168} level="M" marginSize={1} />
      </div>

      <p className="text-center text-xs text-[var(--muted)] break-all">{url}</p>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" className="btn btn-ghost" onClick={() => copy(formatCode(code), 'code')}>
          {copied === 'code' ? 'Copiado!' : 'Copiar código'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => copy(url, 'link')}>
          {copied === 'link' ? 'Copiado!' : 'Copiar link'}
        </button>
      </div>
      <button type="button" className="btn btn-primary w-full" onClick={nativeShare}>
        Compartilhar
      </button>
    </div>
  )
}
