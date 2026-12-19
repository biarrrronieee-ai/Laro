import type { UpgradeFlags } from '../types/game'

export interface Upgrade {
  id: keyof UpgradeFlags
  name: string
  description: string
  cost: number
  level: number
}

export const UPGRADES: Upgrade[] = [
  { id: 'bakery', name: 'Glass Bakery Cabinet', description: 'Unlocks pandesal and pastry demand.', cost: 850, level: 2 },
  { id: 'freezer', name: 'Chest Freezer', description: 'Unlocks cold soda and ice candy.', cost: 1400, level: 3 },
  { id: 'pisoWifi', name: 'Piso-WiFi Vendo', description: 'Generates ₱1 passive income per second.', cost: 700, level: 2 },
  { id: 'pos', name: 'Digital POS', description: 'Shows exact change due at Midnight.', cost: 1100, level: 4 },
  { id: 'ledSign', name: 'Bright LED Sign', description: 'More customers and larger tips.', cost: 1800, level: 5 },
]

export const expansionCost = (base: number, ownedCount: number) =>
  Math.round(base * (1 + ownedCount * 0.35))
