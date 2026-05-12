import { createRootRoute, Outlet } from '@tanstack/react-router'
import { GameProvider } from '../features/persuasion/hooks/GameProvider'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <GameProvider>
      <main className="max-w-3xl mx-auto p-5">
        <Outlet />
      </main>
    </GameProvider>
  )
}
