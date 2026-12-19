import { CATALOG } from '../data/catalog'
import { spawnCustomer, getPhase } from './spawnManager'
import type { GameState, ItemKind, SaveState } from '../types/game'

export type GameAction =
  | { type: 'NEW_GAME' }
  | { type: 'CONTINUE'; save: SaveState }
  | { type: 'TICK'; dt: number }
  | { type: 'ADD_ITEM'; item: ItemKind }
  | { type: 'RESTOCK_START'; item: ItemKind }
  | { type: 'RESTOCK_CANCEL'; item: ItemKind }
  | { type: 'TENDER'; amount: number }
  | { type: 'CLEAR_CHANGE' }
  | { type: 'DISPENSE' }
  | { type: 'APPROVE_LISTA' }
  | { type: 'DECLINE_LISTA' }
  | { type: 'BUY_UPGRADE'; id: 'bakery' | 'freezer' | 'pisoWifi' | 'pos' | 'ledSign'; cost: number }
  | { type: 'OPEN_SHOP' }
  | { type: 'CLOSE_SHOP' }
  | { type: 'OPEN_MENU' }
  | { type: 'END_DAY' }
  | { type: 'NEXT_DAY' }
  | { type: 'TOGGLE_AUDIO' }

export const emptyInventory = (): Record<ItemKind, number> => ({
  coffee: 5, shampoo: 5, sardines: 5, corned: 5, candy: 5, soda: 5, pandesal: 5, ice: 5,
})

export function createInitialState(saved?: SaveState): GameState {
  return {
    screen: saved ? 'playing' : 'menu',
    phase: 'morning',
    minutes: 6 * 60,
    day: saved?.day ?? 1,
    cash: saved?.cash ?? 120,
    reputation: saved?.reputation ?? 50,
    inventory: saved?.inventory ?? emptyInventory(),
    upgrades: saved?.upgrades ?? { bakery: false, freezer: false, pisoWifi: false, pos: false, ledSign: false },
    customer: null,
    bag: [],
    changeTendered: 0,
    ledger: saved?.ledger ?? { gross: 0, cogs: 0, tips: 0, errors: 0, utang: 0, net: 0, entries: [] },
    totalServed: saved?.totalServed ?? 0,
    utangOutstanding: saved?.utangOutstanding ?? 0,
    particles: [],
    toast: '',
    shake: false,
    audioEnabled: true,
    restocking: null,
    restockProgress: 0,
    checkoutLocked: false,
    checkoutLockTimer: 0,
    lastFrameTime: 0,
  }
}

let nextParticleId = 1
let nextCustomerId = 1

function particle(text: string, tone: 'positive' | 'warning'): { id: number; text: string; x: number; y: number; life: number; tone: 'positive' | 'warning' } {
  return { id: nextParticleId++, text, x: 50 + Math.random() * 12, y: 68, life: 1.2, tone }
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'NEW_GAME':
      return { ...createInitialState(), screen: 'playing', customer: spawnCustomer(nextCustomerId++, 360, { freezer: false, ledSign: false, bakery: false }) }
    case 'CONTINUE':
      return { ...createInitialState(action.save), screen: 'playing' }
    case 'OPEN_SHOP':
      return { ...state, screen: 'shop' }
    case 'CLOSE_SHOP':
      return { ...state, screen: 'playing' }
    case 'OPEN_MENU':
      return { ...state, screen: 'menu' }
    case 'TOGGLE_AUDIO':
      return { ...state, audioEnabled: !state.audioEnabled }
    case 'ADD_ITEM': {
      if (state.screen !== 'playing' || state.inventory[action.item] <= 0 || state.checkoutLocked) return state
      const nextCount = state.inventory[action.item] - 1
      return { ...state, inventory: { ...state.inventory, [action.item]: nextCount }, bag: [...state.bag, action.item] }
    }
    case 'RESTOCK_START':
      if (state.restocking || state.inventory[action.item] > 0) return state
      return { ...state, restocking: action.item, restockProgress: 0 }
    case 'RESTOCK_CANCEL':
      if (state.restocking !== action.item) return state
      return { ...state, restocking: null, restockProgress: 0 }
    case 'TENDER':
      return { ...state, changeTendered: Math.min(state.changeTendered + action.amount, 10000) }
    case 'CLEAR_CHANGE':
      return { ...state, changeTendered: 0 }
    case 'APPROVE_LISTA': {
      if (!state.customer || state.customer.archetype !== 'utang') return state
      const principal = state.customer.order.reduce((sum, id) => sum + CATALOG[id].price, 0)
      const capped = principal <= Math.max(30, state.reputation)
      if (!capped) return { ...state, toast: 'Lista limit reached', shake: true, reputation: Math.max(0, state.reputation - 2) }
      const outstanding = state.utangOutstanding + Math.round(principal * 1.25)
      const customer = spawnCustomer(nextCustomerId++, state.minutes, state.upgrades)
      return { ...state, customer, bag: [], changeTendered: 0, utangOutstanding: outstanding, reputation: Math.min(100, state.reputation + 3), toast: 'LISTA APPROVED', particles: [...state.particles, particle(`+₱${Math.round(principal * 1.25)} UTANG`, 'positive')] }
    }
    case 'DECLINE_LISTA':
      if (!state.customer) return state
      {
        const inventory = { ...state.inventory }
        state.bag.forEach((kind) => { inventory[kind] = Math.min(CATALOG[kind].maxStock, inventory[kind] + 1) })
        return { ...state, inventory, customer: spawnCustomer(nextCustomerId++, state.minutes, state.upgrades), bag: [], changeTendered: 0, reputation: Math.max(0, state.reputation - 2), toast: 'LISTA DECLINED', shake: true }
      }
    case 'DISPENSE': {
      if (!state.customer || state.checkoutLocked) return state
      const customer = state.customer
      if (customer.archetype === 'utang') return state
      const due = customer.order.reduce((sum, id) => sum + CATALOG[id].price, 0)
      const bagExact = customer.order.length === state.bag.length &&
        [...customer.order].sort().join('|') === [...state.bag].sort().join('|')
      if (!bagExact) {
        const patience = Math.max(0, customer.patience - 6)
        const inventory = { ...state.inventory }
        state.bag.forEach((kind) => { inventory[kind] = Math.min(CATALOG[kind].maxStock, inventory[kind] + 1) })
        return { ...state, inventory, bag: [], changeTendered: 0, customer: { ...customer, patience, emotion: patience < 7 ? 'angry' : 'impatient' }, shake: true, toast: 'WRONG ITEM', particles: [...state.particles, particle('-WRONG ITEM', 'warning')], ledger: { ...state.ledger, errors: state.ledger.errors + 1 } }
      }
      if (customer.paidWith < due) {
        const short = due - customer.paidWith
        return { ...state, customer: { ...customer, patience: Math.max(0, customer.patience - 6), emotion: 'impatient' }, shake: true, toast: `CUSTOMER SHORT ₱${short}`, particles: [...state.particles, particle(`-₱${short} UNDERPAID`, 'warning')] }
      }
      const changeNeeded = state.customer.paidWith - due
      if (state.changeTendered < changeNeeded) {
        const short = changeNeeded - state.changeTendered
        return { ...state, customer: { ...customer, patience: Math.max(0, customer.patience - 5), emotion: 'impatient' }, shake: true, toast: `₱${short} MORE CHANGE`, particles: [...state.particles, particle(`-₱${short} SHORT`, 'warning')] }
      }
      if (state.changeTendered > changeNeeded) {
        const excess = state.changeTendered - changeNeeded
        return { ...state, customer: { ...customer, patience: Math.max(0, customer.patience - 4), emotion: 'impatient' }, shake: true, toast: `₱${excess} TOO MUCH CHANGE`, particles: [...state.particles, particle(`-₱${excess} OVER`, 'warning')], ledger: { ...state.ledger, net: state.ledger.net - excess } }
      }
      const changeDue = Math.max(0, state.changeTendered)
      const exact = changeNeeded >= 0 && changeDue === changeNeeded
      const cogs = customer.order.reduce((sum, id) => sum + CATALOG[id].cogs, 0)
      const tip = customer.archetype === 'suki' && customer.patience >= 25 ? Math.round(due * 0.15) : exact ? 10 : 0
      const overdeduction = state.changeTendered > customer.paidWith ? state.changeTendered - customer.paidWith : 0
      const cashGain = Math.max(0, customer.paidWith - changeDue - overdeduction)
      const nextCash = Math.max(0, state.cash + cashGain - cogs + tip)
      const netLedger = cashGain - cogs + tip
      return {
        ...state,
        cash: nextCash,
        bag: [],
        changeTendered: 0,
        checkoutLocked: true,
        checkoutLockTimer: 0.35,
        totalServed: state.totalServed + 1,
        reputation: Math.min(100, state.reputation + 1),
        ledger: {
          ...state.ledger,
          gross: state.ledger.gross + cashGain,
          cogs: state.ledger.cogs + cogs,
          tips: state.ledger.tips + tip,
          net: state.ledger.net + netLedger,
        },
        toast: exact ? 'EXACT CHANGE! +₱10 TIP' : 'ORDER SERVED',
        particles: [...state.particles, particle(tip > 0 ? `+₱${tip} TIP` : `+₱${cashGain}`, 'positive')],
        customer: spawnCustomer(nextCustomerId++, state.minutes, state.upgrades),
      }
    }
    case 'BUY_UPGRADE': {
      if (state.upgrades[action.id] || state.cash < action.cost) return { ...state, toast: 'NOT ENOUGH CASH' }
      return { ...state, cash: state.cash - action.cost, upgrades: { ...state.upgrades, [action.id]: true }, toast: 'UPGRADE INSTALLED', particles: [...state.particles, particle('-₱' + action.cost, 'warning')] }
    }
    case 'END_DAY':
      return { ...state, screen: 'ledger' }
    case 'NEXT_DAY': {
      const collected = Math.round(state.utangOutstanding * 0.6)
      const ledger = { gross: 0, cogs: 0, tips: 0, errors: 0, utang: collected, net: collected, entries: [] }
      return { ...state, screen: 'playing', day: state.day + 1, minutes: 6 * 60, cash: state.cash + collected, utangOutstanding: 0, ledger, customer: spawnCustomer(nextCustomerId++, 360, state.upgrades), bag: [], changeTendered: 0 }
    }
    case 'TICK': {
      if (state.screen !== 'playing') return state
      let next = { ...state }
      if (next.checkoutLockTimer > 0) {
        next.checkoutLockTimer = Math.max(0, next.checkoutLockTimer - action.dt)
        if (next.checkoutLockTimer === 0) next.checkoutLocked = false
      }
      const minutes = state.minutes + action.dt * 2
      next.minutes = Math.min(minutes, 24 * 60 - 1)
      next.phase = getPhase(next.minutes)
      if (next.minutes >= 24 * 60 - 1) next.screen = 'ledger'
      if (next.restocking) {
        next.restockProgress = Math.min(1.5, next.restockProgress + action.dt)
        if (next.restockProgress >= 1.5) {
          const cogs = CATALOG[next.restocking].cogs * 5
          if (next.cash >= cogs) {
            next.cash = next.cash - cogs
            next.inventory = { ...next.inventory, [next.restocking]: 5 }
            next.ledger = { ...next.ledger, cogs: next.ledger.cogs + cogs }
            next.toast = 'RESTOCKED'
          } else {
            next.toast = 'NOT ENOUGH CASH'
          }
          next.restocking = null
          next.restockProgress = 0
        }
      }
      if (next.upgrades.pisoWifi) next.cash = next.cash + action.dt
      if (next.customer) {
        const speed = next.customer.archetype === 'commuter' ? 1.4 : 1
        const patience = Math.max(0, next.customer.patience - action.dt * speed)
        const emotion = patience <= 0 ? 'angry' : patience < next.customer.patienceMax * 0.2 ? 'impatient' : patience < next.customer.patienceMax * 0.55 ? 'waiting' : 'happy'
        next.customer = { ...next.customer, patience, emotion }
        next.shake = patience > 0 && patience < next.customer.patienceMax * 0.2
        if (patience <= 0) {
          const inventory = { ...next.inventory }
          next.bag.forEach((kind) => { inventory[kind] = Math.min(CATALOG[kind].maxStock, inventory[kind] + 1) })
          next.inventory = inventory
          next.customer = spawnCustomer(nextCustomerId++, next.minutes, next.upgrades)
          next.bag = []
          next.changeTendered = 0
          next.reputation = Math.max(0, next.reputation - 3)
          next.toast = 'CUSTOMER LEFT'
          next.particles = [...next.particles, particle('WALKED OUT', 'warning')]
          next.shake = true
        }
      } else if (Math.random() < action.dt * 0.35) {
        next.customer = spawnCustomer(nextCustomerId++, next.minutes, next.upgrades)
      }
      next.particles = next.particles.map((p) => ({ ...p, life: p.life - action.dt, y: p.y - action.dt * 8 })).filter((p) => p.life > 0)
      return next
    }
  }
}
