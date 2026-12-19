import type { GameState } from '../../types/game'

export default function TopStatusBar({ state, onAudio, onShop }: { state: GameState; onAudio: () => void; onShop: () => void }) {
  const hour = Math.floor(state.minutes / 60)
  const minute = Math.floor(state.minutes % 60)
  const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
  const phaseLabel = state.phase === 'midnight' ? 'MIDNIGHT RUSH' : state.phase.toUpperCase()
  return (
    <header className="top-status-bar">
      <button className="hud-icon-button" onClick={onShop} aria-label="Open upgrade shop">D{state.day}</button>
      <div className="hud-clock"><strong>{time}</strong><span className={`phase-badge phase-${state.phase}`}>{phaseLabel}</span></div>
      <div className="hud-cash"><span>CASH</span><strong>₱{Math.floor(state.cash).toLocaleString()}</strong></div>
      <div className="reputation" title="Reputation"><span style={{ width: `${state.reputation}%` }} /></div>
      <button className={`audio-toggle ${state.audioEnabled ? 'on' : ''}`} onClick={onAudio} aria-label="Toggle audio">{state.audioEnabled ? '♪' : '×'}</button>
    </header>
  )
}
