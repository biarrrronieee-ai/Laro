import type { Dispatch } from 'react'
import { CATALOG, SHELF_ITEMS } from '../../data/catalog'
import type { GameAction } from '../../engine/gameReducer'
import type { GameState, ItemKind } from '../../types/game'
import ItemIllustration from '../artwork/ItemIllustration'

export default function ShelfGrid({ state, dispatch }: { state: GameState; dispatch: Dispatch<GameAction> }) {
  const visible = SHELF_ITEMS.filter((kind) => {
    if (kind === 'pandesal') return state.upgrades.bakery
    if (kind === 'soda' || kind === 'ice') return state.upgrades.freezer
    return true
  })
  const onRestock = (kind: ItemKind) => dispatch({ type: 'RESTOCK_START', item: kind })
  return (
    <section className="shelf-grid" aria-label="Store shelves">
      <div className="hanging-strip">
        {['coffee', 'shampoo', 'coffee', 'shampoo'].map((kind, i) => <button key={i} onClick={() => dispatch({ type: 'ADD_ITEM', item: kind as ItemKind })} className="sachet-button"><ItemIllustration kind={kind as ItemKind} compact /></button>)}
      </div>
      <div className="product-rack">
        {visible.map((kind) => {
          const stock = state.inventory[kind]
          const locked = CATALOG[kind].tier > 2 && ((kind === 'pandesal' && !state.upgrades.bakery) || ((kind === 'soda' || kind === 'ice') && !state.upgrades.freezer))
          return (
            <button
              key={kind}
              className={`shelf-slot ${stock === 0 ? 'empty' : ''}`}
              disabled={locked}
              onPointerUp={() => stock === 0 ? onRestock(kind) : dispatch({ type: 'ADD_ITEM', item: kind })}
              aria-label={`${CATALOG[kind].name}, ${stock} in stock`}
            >
              {stock > 0 ? <ItemIllustration kind={kind} compact /> : <div className="empty-wireframe" />}
              <span className="stock-count">{stock}/5</span>
              <span className="shelf-price">₱{CATALOG[kind].price}</span>
              {state.restocking === kind && <span className="restock-bar"><i style={{ width: `${state.restockProgress / 1.5 * 100}%` }} /></span>}
            </button>
          )
        })}
      </div>
    </section>
  )
}
