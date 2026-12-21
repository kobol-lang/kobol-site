import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-warm-bg text-clay-800 min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-bg/90 backdrop-blur-md border-b border-clay-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="Kobol" className="w-8 h-8" />
            <span className="font-bold text-xl text-clay-800">Kobol</span>
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium text-clay-700">
            <Link to="/#install" className="hover:text-clay-500">Install</Link>
            <Link to="/blog" className="hover:text-clay-500">Blog</Link>
            <a href="https://github.com/kobol-lang/kobol" className="hover:text-clay-500">GitHub</a>
          </div>
        </div>
      </nav>
      <main className="pt-16">{children}</main>
      <footer className="border-t border-clay-200 bg-clay-50 py-8 px-4 text-center text-sm text-clay-500">
        Kobol · Java 8, 17, and 21
      </footer>
    </div>
  )
}
