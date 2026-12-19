import { CATALOG } from '../data/catalog'
import type { Customer, CustomerArchetype, ItemKind, Phase } from '../types/game'

const names = ['Aling Pacing', 'Kuya Ben', 'Mika', 'Mang Cardo', 'Sister Joy', 'Tito Jun']

export function getPhase(minutes: number): Phase {
  if (minutes < 11 * 60) return 'morning'
  if (minutes < 18 * 60) return 'afternoon'
  return 'midnight'
}

export function spawnCustomer(
  id: number,
  minutes: number,
  upgrades: Record<'freezer' | 'ledSign' | 'bakery', boolean>,
): Customer {
  const roll = Math.random()
  const archetype: CustomerArchetype = roll < 0.55 ? 'suki' : roll < 0.82 ? 'commuter' : 'utang'
  const phase = getPhase(minutes)
  const eligible: ItemKind[] = (Object.keys(CATALOG) as ItemKind[]).filter((kind) => {
    const item = CATALOG[kind]
    if (item.category === 'chilled' && !upgrades.freezer) return false
    if (item.category === 'bakery' && !upgrades.bakery) return false
    return item.tier <= (phase === 'midnight' ? 4 : 3)
  })
  const orderCount = archetype === 'commuter' ? 2 : 1
  const order: ItemKind[] = []
  for (let i = 0; i < orderCount; i += 1) {
    order.push(eligible[Math.floor(Math.random() * eligible.length)] ?? 'coffee')
  }
  const decayModifier = archetype === 'commuter' ? 1.4 : archetype === 'suki' ? 1 : 1.12
  return {
    id,
    name: names[id % names.length],
    archetype,
    order,
    patienceMax: 30 / decayModifier,
    patience: 30 / decayModifier,
    paidWith: [20, 50, 100, 200, 500][Math.floor(Math.random() * 5)],
    emotion: 'waiting',
    outfit: archetype === 'suki' ? 'neighbor' : archetype === 'commuter' ? 'commuter' : 'school',
  }
}
