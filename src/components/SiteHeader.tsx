import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const vscodeMarketplaceUrl =
  'https://marketplace.visualstudio.com/items?itemName=kobol-lang.kobol-language-support'

export function SiteHeader() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      }
    } else if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [hash, pathname])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-bg/90 backdrop-blur-md border-b border-clay-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="Kobol" className="w-8 h-8" />
          <span className="font-bold text-xl text-clay-800" style={{ fontFamily: 'DM Sans, system-ui, sans-serif', letterSpacing: '-0.02em' }}>Kobol</span>
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-6">
            <Link to="/#why" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Why</Link>
            <Link to="/#principles" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Principles</Link>
            <Link to="/blog" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Blog</Link>
            <Link to="/capabilities" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Capabilities</Link>
            <Link to="/#install" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Install</Link>
            <Link to="/#syntax" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Syntax</Link>
            <Link to="/#features" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Features</Link>
            <Link to="/#specs" className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium">Specs</Link>
            <a
              href={vscodeMarketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-clay-700 hover:text-clay-500 transition-colors text-sm font-medium"
            >
              VS Code
            </a>
          </div>
          <a
            href="https://github.com/kobol-lang/kobol"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kobol on GitHub"
            title="View on GitHub"
            className="text-clay-700 hover:text-clay-500 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </div>
      </div>
    </nav>
  )
}
