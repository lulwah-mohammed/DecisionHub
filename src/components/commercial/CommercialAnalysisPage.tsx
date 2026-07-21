import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { PlatformPage } from '@/components/layout/Sidebar'
import { Button } from '@/components/ui/button'
import { ProductPortfolioModule } from '@/components/commercial/ProductPortfolioModule'
import { PricingAnalysisModule } from '@/components/commercial/PricingAnalysisModule'
import { RegionalPerformanceModule } from '@/components/commercial/RegionalPerformanceModule'
import { SegmentLogisticsModule } from '@/components/commercial/SegmentLogisticsModule'
import type { SalesRecord } from '@/types/sales'

interface CommercialAnalysisPageProps {
  rows: SalesRecord[]
  onNavigate: (page: PlatformPage) => void
}

type ModuleKey = 'portfolio' | 'pricing' | 'regional' | 'segment'

const modules: { key: ModuleKey; label: string }[] = [
  { key: 'portfolio', label: 'Product Portfolio' },
  { key: 'pricing', label: 'Pricing Analysis' },
  { key: 'regional', label: 'Regional Performance' },
  { key: 'segment', label: 'Segment & Logistics' },
]

export function CommercialAnalysisPage({ rows, onNavigate }: CommercialAnalysisPageProps) {
  const [activeModule, setActiveModule] = useState<ModuleKey>('portfolio')

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6">
      <h1 className="sr-only">Commercial Analysis</h1>
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        {modules.map((module) => (
          <Button
            key={module.key}
            variant={activeModule === module.key ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveModule(module.key)}
          >
            {module.label}
          </Button>
        ))}
      </div>
      {activeModule === 'portfolio' && <ProductPortfolioModule rows={rows} />}
      {activeModule === 'pricing' && <PricingAnalysisModule rows={rows} />}
      {activeModule === 'regional' && <RegionalPerformanceModule rows={rows} />}
      {activeModule === 'segment' && <SegmentLogisticsModule rows={rows} />}
      <div className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold text-foreground">Continue to Reports</span>
          <span className="text-xs text-muted-foreground">
            Export a complete executive report covering every section of this platform.
          </span>
        </div>
        <Button onClick={() => onNavigate('reports')}>
          Continue
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
