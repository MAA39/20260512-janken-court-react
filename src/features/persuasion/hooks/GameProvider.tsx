import { useSyncExternalStore, type ReactNode } from 'react'
import { gameStore } from './gameStore'
import { GameContext } from './useGame'

export function GameProvider({ children }: { children: ReactNode }) {
  const game = useSyncExternalStore(gameStore.subscribe, gameStore.getSnapshot)
  return <GameContext value={{ game, dispatch: gameStore.dispatch }}>{children}</GameContext>
}
