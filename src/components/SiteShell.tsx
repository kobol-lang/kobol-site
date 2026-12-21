import type { ReactNode } from 'react'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-warm-bg text-clay-800 min-h-screen">
      <SiteHeader />
      <main className="pt-16">{children}</main>
      <SiteFooter />
    </div>
  )
}
