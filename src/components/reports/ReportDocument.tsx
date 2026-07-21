import { forwardRef } from 'react'
import { Logo } from '@/components/layout/Logo'
import { Dashboard } from '@/components/layout/Dashboard'
import { BusinessHealthCard } from '@/components/overview/BusinessHealthCard'
import { DecisionCenter } from '@/components/overview/DecisionCenter'
import { ProductPortfolioModule } from '@/components/commercial/ProductPortfolioModule'
import { PricingAnalysisModule } from '@/components/commercial/PricingAnalysisModule'
import { RegionalPerformanceModule } from '@/components/commercial/RegionalPerformanceModule'
import type { SalesRecord } from '@/types/sales'

interface ReportDocumentProps {
  rows: SalesRecord[]
  datasetName: string
}

export const ReportDocument = forwardRef<HTMLDivElement, ReportDocumentProps>(function ReportDocument(
  { rows, datasetName },
  ref,
) {
  return (
    <div ref={ref} className="flex flex-col gap-8 bg-background p-8">
      <div className="flex items-center justify-between gap-4 border-b border-border pb-6">
        <Logo size="lg" />
        <div className="flex flex-col items-end gap-0.5">
          <span className="text-sm font-semibold text-foreground">Executive Report</span>
          <span className="text-xs text-muted-foreground">
            {datasetName} · {rows.length.toLocaleString()} rows
          </span>
        </div>
      </div>
      <BusinessHealthCard rows={rows} />
      <DecisionCenter rows={rows} forceExpanded />
      <Dashboard rows={rows} />
      <RegionalPerformanceModule rows={rows} />
      <ProductPortfolioModule rows={rows} />
      <PricingAnalysisModule rows={rows} />
    </div>
  )
})
