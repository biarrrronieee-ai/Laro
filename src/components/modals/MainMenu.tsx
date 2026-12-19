import { useEffect, useState } from 'react'

export default function MainMenu({ hasSave, onContinue, onNew }: { hasSave: boolean; onContinue: () => void; onNew: () => void }) {
  const [minute, setMinute] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setMinute((m) => (m + 1) % 360), 100)
    return () => window.clearInterval(id)
  }, [])
  return (
    <div className="main-menu">
      <div className="menu-neon" style={{ transform: `translateX(${Math.sin(minute / 20) * 3}px)` }}>
        <span>SARI-SARI</span><strong>TYCOON</strong><em>MIDNIGHT RUSH</em>
      </div>
      <div className="menu-store">
        <div className="menu-awning" /><div className="menu-light" />
        <div className="menu-shelves"><i/><i/><i/><i/><i/><i/></div>
      </div>
      <div className="menu-actions">
        {hasSave && <button className="primary-menu-button" onClick={onContinue}>CONTINUE SHIFT</button>}
        <button className={hasSave ? 'secondary-menu-button' : 'primary-menu-button'} onClick={onNew}>{hasSave ? 'NEW GAME' : 'OPEN STORE'}</button>
      </div>
      <small>MANILA • 12:00 AM</small>
    </div>
  )
}
