import type { Dispatch } from 'react'
import type { GameAction } from '../../engine/gameReducer'
import type { GameState } from '../../types/game'
import ItemIllustration from '../artwork/ItemIllustration'

export default function CounterDeck({ state, dispatch }: { state: GameState; dispatch: Dispatch<GameAction> }) {
  return (
    <section className="counter-deck">
      <div className="counter-top">
        <div className="bag-zone" aria-label="Sando bag packing zone">
          <div className="bag-label">SANDO BAG</div>
          <div className="sando-bag">
            {state.bag.map((kind, i) => <span className="bag-item" key={`${kind}-${i}`} style={{ '--i': i } as React.CSSProperties}><ItemIllustration kind={kind} compact /></span>)}
          </div>
        </div>
        <div className="packing-actions">
          {state.customer?.archetype === 'utang' ? (
            <>
              <button className="serve-button approve" onClick={() => dispatch({ type: 'APPROVE_LISTA' })}>APPROVE<br/>LISTA</button>
              <button className="serve-button decline" onClick={() => dispatch({ type: 'DECLINE_LISTA' })}>DECLINE</button>
            </>
          ) : (
            <button className="serve-button" onClick={() => dispatch({ type: 'DISPENSE' })} disabled={state.checkoutLocked}>DISPENSE<br/>&amp; SERVE</button>
          )}
        </div>
      </div>
      {state.toast && <div className="game-toast">{state.toast}</div>}
    </section>
  )
}
