/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
import React from 'react'
import { Button } from './button'
import { useRouter } from '../../router'

type Route = '/' | '/counter'

interface NavLinkProps {
  to: Route
  children: React.ReactNode
  active?: boolean
}

function NavLink({ to, children, active }: NavLinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    window.history.pushState(null, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <Button
      asChild
      variant={active ? 'default' : 'ghost'}
      size="sm"
    >
      <a href={to} onClick={handleClick}>
        {children}
      </a>
    </Button>
  )
}

export default function Header() {
  const { currentPath } = useRouter()

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center gap-2">
        <NavLink to="/" active={currentPath === '/'}>
          Home
        </NavLink>
        <NavLink to="/counter" active={currentPath === '/counter'}>
          Counter
        </NavLink>
      </div>
    </nav>
  )
}
