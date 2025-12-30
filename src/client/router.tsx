/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React, { useState, useEffect } from 'react'
import Home from './pages/Home'
import Counter from './pages/Counter'

type Route = '/' | '/counter'

const routes: Record<Route, React.ComponentType> = {
  '/': Home,
  '/counter': Counter,
}

function Link({ to, children, onClick }: { to: string; children: React.ReactNode; onClick?: () => void }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
    onClick?.()
  }

  return (
    <a href={to} onClick={handleClick} style={{ cursor: 'pointer', textDecoration: 'none', color: '#0066cc' }}>
      {children}
    </a>
  )
}

function Router() {
  const [currentPath, setCurrentPath] = useState<Route>('/')

  useEffect(() => {
    // Set initial path from URL on client side only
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
    <div>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', padding: '1rem', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Home</Link>
        <Link to="/counter">Counter</Link>
      </nav>
      <Component />
    </div>
  )
}

export default Router
