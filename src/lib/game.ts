import { decodeRoom, encodeRoom, formatCode, type RoomPayload } from './encode'
import { getPack, type Location } from './locations'
import { mulberry32, nextSeed, pickIndex, shuffleInPlace } from './rng'

export { formatCode }

export const SPY_LABEL = 'Você é o espião'

export interface PlayerAssignment {
  playerIndex: number // 1-based
  isSpy: boolean
  locationName: string | null
  role: string | null
}

export interface RoundState {
  seed: number
  playerCount: number
  packId: number
  location: Location
  spyIndex: number // 0-based
  /** Papel por jogador (índice 0-based). Espião tem null. */
  roles: (string | null)[]
  code: string
}

export function deriveRound(payload: RoomPayload): RoundState {
  const pack = getPack(payload.packId)
  const rng = mulberry32(payload.seed >>> 0)

  const location = pack.locations[pickIndex(rng, pack.locations.length)]!
  const spyIndex = pickIndex(rng, payload.playerCount)

  // Embaralha os papéis do local e atribui aos não-espiões
  const rolePool = shuffleInPlace([...location.roles], rng)
  const roles: (string | null)[] = Array.from({ length: payload.playerCount }, () => null)

  let roleCursor = 0
  for (let i = 0; i < payload.playerCount; i++) {
    if (i === spyIndex) continue
    roles[i] = rolePool[roleCursor % rolePool.length]!
    roleCursor++
  }

  return {
    seed: payload.seed >>> 0,
    playerCount: payload.playerCount,
    packId: payload.packId,
    location,
    spyIndex,
    roles,
    code: encodeRoom(payload),
  }
}

export function assignmentFor(
  round: RoundState,
  playerIndex1Based: number,
): PlayerAssignment {
  const i = playerIndex1Based - 1
  if (i < 0 || i >= round.playerCount) {
    throw new Error('Número de jogador inválido')
  }
  const isSpy = i === round.spyIndex
  return {
    playerIndex: playerIndex1Based,
    isSpy,
    locationName: isSpy ? null : round.location.name,
    role: isSpy ? null : round.roles[i]!,
  }
}

export function createRoom(playerCount: number, packId = 0, seed?: number): RoundState {
  const payload: RoomPayload = {
    seed: seed ?? (typeof crypto !== 'undefined'
      ? (() => {
          const b = new Uint32Array(1)
          crypto.getRandomValues(b)
          return b[0]! || 1
        })()
      : (Math.floor(Math.random() * 0xffffffff) >>> 0) || 1),
    playerCount,
    packId,
  }
  return deriveRound(payload)
}

export function joinFromCode(code: string): RoundState {
  return deriveRound(decodeRoom(code))
}

export function advanceRound(current: RoundState): RoundState {
  return deriveRound({
    seed: nextSeed(current.seed),
    playerCount: current.playerCount,
    packId: current.packId,
  })
}

export function roomPath(code: string, player?: number): string {
  const base = `/sala/${code}`
  return player != null ? `${base}?p=${player}` : base
}

export function shareUrl(code: string, origin = typeof window !== 'undefined' ? window.location.origin : ''): string {
  return `${origin}/sala/${code}`
}
