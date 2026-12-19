export type ItemKind = 'coffee' | 'shampoo' | 'sardines' | 'corned' | 'candy' | 'soda' | 'pandesal' | 'ice';
export type Phase = 'morning' | 'afternoon' | 'midnight';
export type CustomerArchetype = 'suki' | 'commuter' | 'utang';
export type Emotion = 'happy' | 'waiting' | 'impatient' | 'angry';
export type Screen = 'menu' | 'playing' | 'ledger' | 'shop';

export interface Item {
  id: ItemKind;
  name: string;
  category: 'pantry' | 'chilled' | 'bakery' | 'hygiene';
  price: number;
  cogs: number;
  tier: number;
  stock: number;
  maxStock: number;
  restockSeconds: number;
}

export interface Customer {
  id: number;
  name: string;
  archetype: CustomerArchetype;
  order: ItemKind[];
  patienceMax: number;
  patience: number;
  paidWith: number;
  emotion: Emotion;
  outfit: 'school' | 'commuter' | 'neighbor' | 'driver';
}

export interface Particle {
  id: number;
  text: string;
  x: number;
  y: number;
  life: number;
  tone: 'positive' | 'warning';
}

export interface LedgerEntry {
  label: string;
  amount: number;
}

export interface DayLedger {
  gross: number;
  cogs: number;
  tips: number;
  errors: number;
  utang: number;
  net: number;
  entries: LedgerEntry[];
}

export interface UpgradeFlags {
  bakery: boolean;
  freezer: boolean;
  pisoWifi: boolean;
  pos: boolean;
  ledSign: boolean;
}

export interface SaveState {
  version: 1;
  day: number;
  cash: number;
  reputation: number;
  inventory: Record<ItemKind, number>;
  upgrades: UpgradeFlags;
  ledger: DayLedger;
  totalServed: number;
  utangOutstanding: number;
}

export interface GameState {
  screen: Screen;
  phase: Phase;
  minutes: number;
  day: number;
  cash: number;
  reputation: number;
  inventory: Record<ItemKind, number>;
  upgrades: UpgradeFlags;
  customer: Customer | null;
  bag: ItemKind[];
  changeTendered: number;
  ledger: DayLedger;
  totalServed: number;
  utangOutstanding: number;
  particles: Particle[];
  toast: string;
  shake: boolean;
  audioEnabled: boolean;
  restocking: ItemKind | null;
  restockProgress: number;
  checkoutLocked: boolean;
  checkoutLockTimer: number;
  lastFrameTime: number;
}
