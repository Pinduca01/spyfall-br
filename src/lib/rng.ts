/** Mulberry32 — PRNG determinístico a partir de uma seed 32-bit. */
export function mulberry32(seed: number): () => number {
  let t = seed >>> 0
  return () => {
    t = (t + 0x6d2b79f5) >>> 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

export function pickIndex(rng: () => number, length: number): number {
  return Math.floor(rng() * length)
}

export function shuffleInPlace<T>(items: T[], rng: () => number): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = pickIndex(rng, i + 1)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

/** Avança a seed para a próxima rodada (ainda 32-bit unsigned). */
export function nextSeed(seed: number): number {
  return (Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) + 1) >>> 0
}

export function randomSeed(): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buf = new Uint32Array(1)
    crypto.getRandomValues(buf)
    return buf[0]!
  }
  return (Math.floor(Math.random() * 0xffffffff) >>> 0) || 1
}
