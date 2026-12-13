import { SAVE_KEY } from './engine'
import type { GameState } from './types'

export const SAVE_SLOT_COUNT = 5

type SaveSlot = number

function getSlotKey(slot: SaveSlot) {
  return `${SAVE_KEY}-slot-${slot}`
}

function isValidGameState(value: unknown): value is GameState {
  if (!value || typeof value !== 'object') return false
  const state = value as Partial<GameState>
  return state.version === 1 && !!state.player && Array.isArray(state.player.inventory)
}

export function loadGame(slot: SaveSlot = 1): GameState | null {
  if (typeof window === 'undefined' || !Number.isInteger(slot) || slot < 1 || slot > SAVE_SLOT_COUNT) return null

  try {
    const raw = window.localStorage.getItem(getSlotKey(slot))
      ?? (slot === 1 ? window.localStorage.getItem(SAVE_KEY) : null)
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    return isValidGameState(value) ? value : null
  } catch {
    return null
  }
}

export function saveGame(state: GameState, slot: SaveSlot = 1): boolean {
  if (typeof window === 'undefined' || !Number.isInteger(slot) || slot < 1 || slot > SAVE_SLOT_COUNT) return false

  try {
    window.localStorage.setItem(getSlotKey(slot), JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function getSavedSlots(): number[] {
  return Array.from({ length: SAVE_SLOT_COUNT }, (_, index) => index + 1).filter(slot => loadGame(slot) !== null)
}

export function deleteSave(slot: SaveSlot = 1): void {
  if (typeof window === 'undefined' || !Number.isInteger(slot) || slot < 1 || slot > SAVE_SLOT_COUNT) return
  window.localStorage.removeItem(getSlotKey(slot))
  if (slot === 1) window.localStorage.removeItem(SAVE_KEY)
}
