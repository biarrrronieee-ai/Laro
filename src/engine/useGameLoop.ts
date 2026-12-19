import { useEffect, useRef } from 'react'
import type { GameState } from '../types/game'

export type LoopAction = (dt: number) => void

export function useGameLoop(state: GameState, tick: LoopAction) {
  const tickRef = useRef(tick)
  tickRef.current = tick
  useEffect(() => {
    let frame = 0
    let previous = performance.now()
    const loop = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05)
      previous = now
      tickRef.current(dt)
      frame = requestAnimationFrame(loop)
    }
    if (state.screen === 'playing') frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [state.screen])
}
