'use client'

import { usePathname } from 'next/navigation'

// plain links, so each view loads its own page. the graph changes the url itself,
// which left the client router out of step with the url
export default function Nav() {
  const path = usePathname()
  return (
    <nav className="toggle" aria-label="view">
      <a href="/" aria-current={path === '/' ? 'page' : undefined}>
        graph
      </a>
      <a href="/channels" aria-current={path === '/channels' || path.startsWith('/c/') ? 'page' : undefined}>
        index
      </a>
      <a href="/drift" aria-current={path === '/drift' ? 'page' : undefined}>
        drift
      </a>
      <a href="/about" aria-current={path === '/about' ? 'page' : undefined}>
        about
      </a>
      <a href="/try" aria-current={path === '/try' ? 'page' : undefined}>
        make a map
      </a>
    </nav>
  )
}
