import type { Dispatch } from 'react'
import { UPGRADES } from '../../data/upgrades'
import type { GameAction } from '../../engine/gameReducer'
import type { GameState } from '../../types/game'

export default function UpgradeShop({ state, dispatch }: { state: GameState; dispatch: Dispatch<GameAction> }) {
  return (
    <div className="upgrade-shop">
      <header><button onClick={() => dispatch({ type: 'CLOSE_SHOP' })}>×</button><strong>STORE RENOVATIONS</strong><span>₱{Math.floor(state.cash).toLocaleString()}</span></header>
      <div className="shop-grid">
        {UPGRADES.map((upgrade) => {
          const owned = state.upgrades[upgrade.id]
          return (
            <article key={upgrade.id} className={owned ? 'owned' : ''}>
              <div className={`upgrade-art upgrade-${upgrade.id}`}><i/><b/><span/></div>
              <h3>{upgrade.name}</h3><p>{upgrade.description}</p>
              <button disabled={owned || state.cash < upgrade.cost} onClick={() => dispatch({ type: 'BUY_UPGRADE', id: upgrade.id, cost: upgrade.cost })}>
                {owned ? 'INSTALLED' : `₱${upgrade.cost}`}
              </button>
            </article>
          )
        })}
      </div>
      <button className="shop-back" onClick={() => dispatch({ type: 'CLOSE_SHOP' })}>BACK TO STORE</button>
    </div>
  )
}
