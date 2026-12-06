import { describe, expect, it } from 'vitest'
import { encodeRoom } from './encode'
import { PACK_BRASIL } from './locations'
import {
  advanceRound,
  assignmentFor,
  createRoom,
  deriveRound,
  joinFromCode,
  SPY_LABEL,
} from './game'
import { nextSeed } from './rng'

describe('deriveRound — consenso offline', () => {
  it('todos os “celulares” com o mesmo código chegam na mesma distribuição', () => {
    const payload = { seed: 123456789, playerCount: 8, packId: 0 }
    const code = encodeRoom(payload)

    const phoneA = joinFromCode(code)
    const phoneB = joinFromCode(code)
    const phoneC = deriveRound(payload)

    expect(phoneA.location.id).toBe(phoneB.location.id)
    expect(phoneA.spyIndex).toBe(phoneB.spyIndex)
    expect(phoneA.roles).toEqual(phoneB.roles)
    expect(phoneA).toMatchObject({
      location: phoneC.location,
      spyIndex: phoneC.spyIndex,
      roles: phoneC.roles,
      code: phoneC.code,
    })
  })

  it('escolhe exatamente um espião', () => {
    for (let seed = 1; seed <= 200; seed++) {
      for (let players = 3; players <= 12; players++) {
        const round = deriveRound({ seed, playerCount: players, packId: 0 })
        const spies = round.roles.filter((r) => r === null)
        expect(spies).toHaveLength(1)
        expect(round.spyIndex).toBeGreaterThanOrEqual(0)
        expect(round.spyIndex).toBeLessThan(players)
        expect(round.roles[round.spyIndex]).toBeNull()

        let spyCount = 0
        for (let p = 1; p <= players; p++) {
          const a = assignmentFor(round, p)
          if (a.isSpy) {
            spyCount++
            expect(a.locationName).toBeNull()
            expect(a.role).toBeNull()
          } else {
            expect(a.locationName).toBe(round.location.name)
            expect(a.role).toBeTruthy()
            expect(round.location.roles).toContain(a.role)
          }
        }
        expect(spyCount).toBe(1)
      }
    }
  })

  it('rótulo do espião é o texto esperado', () => {
    expect(SPY_LABEL).toBe('Você é o espião')
  })

  it('local vem do pacote Brasil', () => {
    const round = createRoom(5, 0, 777)
    expect(PACK_BRASIL.locations.some((l) => l.id === round.location.id)).toBe(true)
    expect(round.location.roles.length).toBeGreaterThanOrEqual(5)
    expect(round.location.roles.length).toBeLessThanOrEqual(7)
  })

  it('Nova rodada muda a seed e pode mudar a distribuição, mas permanece determinística', () => {
    const first = createRoom(6, 0, 42)
    const second = advanceRound(first)
    expect(second.seed).toBe(nextSeed(first.seed))
    expect(second.playerCount).toBe(first.playerCount)
    expect(second.code).not.toBe(first.code)

    const again = joinFromCode(second.code)
    expect(again.spyIndex).toBe(second.spyIndex)
    expect(again.location.id).toBe(second.location.id)
    expect(again.roles).toEqual(second.roles)
  })

  it('mesmo seed + jogadores = mesma sala em qualquer dispositivo', () => {
    const a = createRoom(9, 0, 0xc0ffee)
    const b = createRoom(9, 0, 0xc0ffee)
    expect(a.code).toBe(b.code)
    expect(a.spyIndex).toBe(b.spyIndex)
    expect(a.location.id).toBe(b.location.id)
    expect(a.roles).toEqual(b.roles)
  })
})
