import type { Dispatch } from 'react'
import type { GameAction } from '../../engine/gameReducer'
import type { GameState } from '../../types/game'

const DENOMINATIONS = [20, 50, 100, 200, 500, 1000, 1, 5, 10]

export default function CashDrawer({ state, dispatch }: { state: GameState; dispatch: Dispatch<GameAction> }) {
  const due = state.customer ? state.customer.paidWith - state.customer.order.reduce((sum, kind) => sum + ({ coffee:12, shampoo:10, sardines:28, corned:42, candy:5, soda:25, pandesal:8, ice:10 }[kind]), 0) : 0
  const showDue = state.upgrades.pos && state.phase === 'midnight'
  return (
    <section className="cash-drawer">
      <button className="drawer-clear" onClick={() => dispatch({ type: 'CLEAR_CHANGE' })}>CLR</button>
      <div className="register-screen"><span>{showDue ? `CHANGE DUE ₱${Math.max(0, due)}` : 'CHANGE'}</span><strong>₱{state.changeTendered}</strong></div>
      <div className="currency-grid">
        {DENOMINATIONS.map((amount) => (
          <button
            key={amount}
            className={amount >= 20 ? `bill bill-${amount}` : `coin coin-${amount}`}
            onClick={() => dispatch({ type: 'TENDER', amount })}
            aria-label={`Add ${amount} pesos`}
          >
            {amount >= 20 ? <><small>PHILIPPINES</small><strong>₱{amount}</strong><i /></> : <><b>₱</b><strong>{amount}</strong></>}
          </button>
        ))}
      </div>
    </section>
  )
}
