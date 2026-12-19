import type { Item, ItemKind } from '../types/game'

export const CATALOG: Record<ItemKind, Item> = {
  coffee: { id: 'coffee', name: 'Nescafe 3-in-1', category: 'pantry', price: 12, cogs: 8, tier: 1, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  shampoo: { id: 'shampoo', name: 'Sachet Shampoo', category: 'hygiene', price: 10, cogs: 6, tier: 1, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  sardines: { id: 'sardines', name: 'Sardinas', category: 'pantry', price: 28, cogs: 20, tier: 1, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  corned: { id: 'corned', name: 'Corned Beef', category: 'pantry', price: 42, cogs: 31, tier: 2, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  candy: { id: 'candy', name: 'Mixed Candy', category: 'pantry', price: 5, cogs: 2, tier: 1, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  soda: { id: 'soda', name: 'Cold Soda', category: 'chilled', price: 25, cogs: 15, tier: 3, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  pandesal: { id: 'pandesal', name: 'Pandesal', category: 'bakery', price: 8, cogs: 4, tier: 3, stock: 5, maxStock: 5, restockSeconds: 1.5 },
  ice: { id: 'ice', name: 'Ice Candy', category: 'chilled', price: 10, cogs: 5, tier: 4, stock: 5, maxStock: 5, restockSeconds: 1.5 },
}

export const SHELF_ITEMS: ItemKind[] = ['coffee', 'shampoo', 'sardines', 'corned', 'candy', 'soda', 'pandesal', 'ice']
