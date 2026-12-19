import type { SaveState } from '../types/game'

const KEY = 'sari_sari_save_v1'

export const createSave = (state: SaveState): SaveState => ({ ...state, version: 1 })

export function loadSave(): SaveState | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const value = JSON.parse(raw) as Partial<SaveState>
    if (value.version !== 1 || typeof value.cash !== 'number' || !value.inventory || !value.upgrades) return null
    return value as SaveState
  } catch {
    return null
  }
}

export function saveGame(state: SaveState): void {
  localStorage.setItem(KEY, JSON.stringify(createSave(state)))
}

export function clearSave(): void {
  localStorage.removeItem(KEY)
}
