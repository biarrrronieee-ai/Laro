import { useEffect, useReducer, useState } from 'react'
import { createInitialState, gameReducer } from './engine/gameReducer'
import { useGameLoop } from './engine/useGameLoop'
import { loadSave, saveGame } from './engine/storage'
import { soundEngine } from './engine/soundEngine'
import TopStatusBar from './components/hud/TopStatusBar'
import CustomerQueueBar from './components/hud/CustomerQueueBar'
import StorefrontScene from './components/artwork/StorefrontScene'
import CustomerAvatar from './components/artwork/CustomerAvatar'
import ShelfGrid from './components/workstation/ShelfGrid'
import CounterDeck from './components/workstation/CounterDeck'
import CashDrawer from './components/workstation/CashDrawer'
import MainMenu from './components/modals/MainMenu'
import EndOfDayLedger from './components/modals/EndOfDayLedger'
import UpgradeShop from './components/modals/UpgradeShop'

export default function App() {
  const saved = loadSave()
  const [state, dispatch] = useReducer(gameReducer, createInitialState(saved ?? undefined))
  const [hasSave, setHasSave] = useState(Boolean(saved))
  useGameLoop(state, (dt) => dispatch({ type: 'TICK', dt }))
  useEffect(() => {
    if (state.screen === 'playing') {
      saveGame({
        version: 1, day: state.day, cash: state.cash, reputation: state.reputation,
        inventory: state.inventory, upgrades: state.upgrades, ledger: state.ledger,
        totalServed: state.totalServed, utangOutstanding: state.utangOutstanding,
      })
    }
  }, [state.day, state.cash, state.reputation, state.inventory, state.upgrades, state.ledger, state.totalServed, state.utangOutstanding, state.screen])
  useEffect(() => {
    soundEngine.enabled = state.audioEnabled
  }, [state.audioEnabled])

  const toggleAudio = () => {
    soundEngine.unlock()
    dispatch({ type: 'TOGGLE_AUDIO' })
  }

  const frame = (
    <main className={`game-shell phase-${state.phase} ${state.shake ? 'screen-shake' : ''}`}>
      {state.screen === 'menu' && <MainMenu hasSave={hasSave} onContinue={() => { if (saved) dispatch({ type: 'CONTINUE', save: saved }) }} onNew={() => { setHasSave(false); dispatch({ type: 'NEW_GAME' }) }} />}
      {state.screen === 'playing' && (
        <>
          <TopStatusBar state={state} onAudio={toggleAudio} onShop={() => dispatch({ type: 'OPEN_SHOP' })} />
          <section className="upper-zone">
            <StorefrontScene phase={state.phase} led={state.upgrades.ledSign} wifi={state.upgrades.pisoWifi} />
            <div className="customer-stage"><CustomerAvatar customer={state.customer}/></div>
            <CustomerQueueBar customer={state.customer}/>
          </section>
          <ShelfGrid state={state} dispatch={dispatch}/>
          <section className="bottom-zone">
            <CounterDeck state={state} dispatch={dispatch}/>
            <CashDrawer state={state} dispatch={dispatch}/>
          </section>
          {state.particles.map((particle) => <div className={`floating-text ${particle.tone}`} key={particle.id} style={{ left: `${particle.x}%`, top: `${particle.y}%`, opacity: Math.min(1, particle.life) }}>{particle.text}</div>)}
        </>
      )}
      {state.screen === 'shop' && <UpgradeShop state={state} dispatch={dispatch}/>}
      {state.screen === 'ledger' && <EndOfDayLedger ledger={state.ledger} day={state.day} onNext={() => dispatch({ type: 'NEXT_DAY' })}/>}
    </main>
  )
  return <div className="app-backdrop"><div className="atmosphere-blur"/>{frame}</div>
}
