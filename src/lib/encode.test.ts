import { describe, expect, it } from 'vitest'
import { decodeRoom, encodeRoom, formatCode, MAX_PLAYERS, MIN_PLAYERS } from './encode'

describe('encodeRoom / decodeRoom', () => {
  it('round-trips seed, players e pack', () => {
    const payload = { seed: 0xdeadbeef, playerCount: 7, packId: 0 }
    const code = encodeRoom(payload)
    expect(code).toHaveLength(9)
    expect(decodeRoom(code)).toEqual(payload)
  })

  it('aceita código com hífens e minúsculas', () => {
    const code = encodeRoom({ seed: 42, playerCount: 4, packId: 0 })
    const formatted = formatCode(code).toLowerCase()
    expect(decodeRoom(formatted)).toEqual({ seed: 42, playerCount: 4, packId: 0 })
  })

  it('rejeita checksum inválido', () => {
    const code = encodeRoom({ seed: 1, playerCount: 5, packId: 0 })
    const chars = code.split('')
    // Corrompe o nibble de checksum (último caractere) até o decode falhar
    const original = chars[8]!
    let flipped = false
    for (const ch of '23456789ABCDEFGHJKLMNPQRSTUVWXYZ') {
      if (ch === original) continue
      chars[8] = ch
      try {
        decodeRoom(chars.join(''))
      } catch {
        flipped = true
        break
      }
    }
    expect(flipped).toBe(true)
  })

  it('cobre limites de jogadores', () => {
    for (let n = MIN_PLAYERS; n <= MAX_PLAYERS; n++) {
      const code = encodeRoom({ seed: 99 + n, playerCount: n, packId: 0 })
      expect(decodeRoom(code).playerCount).toBe(n)
    }
  })
})
