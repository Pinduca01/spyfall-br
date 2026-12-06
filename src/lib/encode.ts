/**
 * Código de sala curto e sem ambiguidade (sem 0/O/1/I).
 * Payload (40 bits): seed 32 + (players-3) 4 + packId 4
 * + checksum 5 bits → 45 bits → 9 caracteres base32.
 */

const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const BASE = ALPHABET.length

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 12

export interface RoomPayload {
  seed: number
  playerCount: number
  packId: number
}

function checksum5(seed: number, playerBits: number, packBits: number): number {
  // Mistura simples e estável
  let x = (seed ^ (playerBits << 8) ^ (packBits << 12) ^ 0xa5a5a5a5) >>> 0
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b) >>> 0
  return x % 32
}

function encodeBits(value: number, bitCount: number): string {
  let v = value >>> 0
  const chars: string[] = []
  const groups = Math.ceil(bitCount / 5)
  for (let i = 0; i < groups; i++) {
    chars.push(ALPHABET[v & 31]!)
    v >>>= 5
  }
  return chars.reverse().join('')
}

function decodeBits(str: string): number {
  let v = 0
  for (const ch of str) {
    const idx = ALPHABET.indexOf(ch)
    if (idx < 0) throw new Error('Código inválido')
    v = (v << 5) | idx
  }
  return v >>> 0
}

export function encodeRoom(payload: RoomPayload): string {
  const { seed, playerCount, packId } = payload
  if (playerCount < MIN_PLAYERS || playerCount > MAX_PLAYERS) {
    throw new Error(`Jogadores devem ser entre ${MIN_PLAYERS} e ${MAX_PLAYERS}`)
  }
  if (packId < 0 || packId > 15) {
    throw new Error('Pacote inválido')
  }

  const playerBits = playerCount - MIN_PLAYERS
  const packBits = packId & 15
  const cs = checksum5(seed >>> 0, playerBits, packBits)

  // 32 seed + 4 players + 4 pack + 5 checksum = 45 bits → 9 chars
  // Empacotar em um BigInt-ish via dois números
  // Layout big-endian em 9 chars: seed(32) | player(4) | pack(4) | cs(5)
  // = 45 bits. Codificamos como string base32 de 9 dígitos.

  // Usamos BigInt para clareza
  let bits =
    (BigInt(seed >>> 0) << 13n) |
    (BigInt(playerBits) << 9n) |
    (BigInt(packBits) << 5n) |
    BigInt(cs)

  const chars: string[] = []
  for (let i = 0; i < 9; i++) {
    chars.push(ALPHABET[Number(bits & 31n)]!)
    bits >>= 5n
  }
  return chars.reverse().join('')
}

export function decodeRoom(code: string): RoomPayload {
  const cleaned = code
    .trim()
    .toUpperCase()
    .replace(/[\s\-]/g, '')
  if (cleaned.length !== 9) {
    throw new Error('Código deve ter 9 caracteres')
  }
  for (const ch of cleaned) {
    if (ALPHABET.indexOf(ch) < 0) throw new Error('Código inválido')
  }

  let bits = 0n
  for (const ch of cleaned) {
    bits = (bits << 5n) | BigInt(ALPHABET.indexOf(ch))
  }

  const cs = Number(bits & 31n)
  const packBits = Number((bits >> 5n) & 15n)
  const playerBits = Number((bits >> 9n) & 15n)
  const seed = Number((bits >> 13n) & 0xffffffffn) >>> 0

  if (cs !== checksum5(seed, playerBits, packBits)) {
    throw new Error('Código inválido (checksum)')
  }

  const playerCount = playerBits + MIN_PLAYERS
  if (playerCount < MIN_PLAYERS || playerCount > MAX_PLAYERS) {
    throw new Error('Número de jogadores inválido')
  }

  return { seed, playerCount, packId: packBits }
}

export function normalizeCode(input: string): string {
  return input.trim().toUpperCase().replace(/[\s\-]/g, '')
}

/** Formata para leitura humana: XXX-XXX-XXX */
export function formatCode(code: string): string {
  const c = normalizeCode(code)
  if (c.length !== 9) return c
  return `${c.slice(0, 3)}-${c.slice(3, 6)}-${c.slice(6)}`
}

// Evita tree-shake acidental de helpers internos em testes
export const __test = { encodeBits, decodeBits, checksum5, ALPHABET, BASE }
