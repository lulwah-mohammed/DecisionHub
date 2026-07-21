import { ArrowRight } from 'lucide-react'
import type { PlatformPage } from '@/components/layout/Sidebar'
import { Dashboard } from '@/components/layout/Dashboard'
import { BusinessHealthCard } from '@/components/overview/BusinessHealthCard'
import { DecisionCenter } from '@/components/overview/DecisionCenter'
import { Button } from '@/components/ui/button'
import type { SalesRecord } from '@/types/sales'

interface OverviewPageProps {
  rows: SalesRecord[]
  onNavigate: (page: PlatformPage) => void
}

export function OverviewPage({ rows, onNavigate }: OverviewPageProps) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
      <h1 className="sr-only">Overview</h1>
      <BusinessHealthCard rows={rows} />
      <DecisionCenter rows={rows} />
      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Performance Brief
        </span>
        <Dashboard rows={rows} />
      </div>
      <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold text-foreground">Continue to Commercial Analysis</span>
          <span className="text-xs text-muted-foreground">
            Explore Product Portfolio, Pricing, Regional Performance, and Segment &amp; Logistics in depth.
          </span>
        </div>
        <Button onClick={() => onNavigate('commercial')}>
          Continue
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
