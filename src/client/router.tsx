/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React, { useState, useEffect, createContext, useContext } from 'react'
import Home from './pages/Home'
import Counter from './pages/Counter'

export type Route = '/' | '/counter'

export const routes: Record<Route, React.ComponentType> = {
  '/': Home,
  '/counter': Counter,
}

const RouterContext = createContext<{
  currentPath: Route
  setCurrentPath: (path: Route) => void
} | null>(null)

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) {
    throw new Error('useRouter must be used within RouterProvider')
  }
  return context
}

export default function Router({ children }: { children?: React.ReactNode }) {
  const [currentPath, setCurrentPath] = useState<Route>('/')

  useEffect(() => {
    const initialPath = window.location.pathname as Route
    setCurrentPath(initialPath)

    const handlePopState = () => {
      const path = window.location.pathname as Route
      setCurrentPath(path)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const Component = routes[currentPath] || Home

  return (
    <RouterContext.Provider value={{ currentPath, setCurrentPath }}>
      {children || <Component />}
    </RouterContext.Provider>
  )
}
