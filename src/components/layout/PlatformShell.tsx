import { lazy, Suspense, useState } from 'react'
import { Sidebar, type PlatformPage } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { OverviewPage } from '@/components/overview/OverviewPage'
import { CommercialAnalysisPage } from '@/components/commercial/CommercialAnalysisPage'
import { useDatasetStore } from '@/store/useDatasetStore'
import type { SalesRecord } from '@/types/sales'

const ReportsPage = lazy(() =>
  import('@/components/reports/ReportsPage').then((module) => ({ default: module.ReportsPage })),
)

interface PlatformShellProps {
  rows: SalesRecord[]
  datasetName: string
}

export function PlatformShell({ rows, datasetName }: PlatformShellProps) {
  const [page, setPage] = useState<PlatformPage>('overview')
  const reset = useDatasetStore((state) => state.reset)

  return (
    <div className="flex min-h-svh bg-background">
      <Sidebar page={page} onNavigate={setPage} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar datasetName={datasetName} rowCount={rows.length} onReset={reset} />
        <main className="flex-1">
          {page === 'overview' && <OverviewPage rows={rows} onNavigate={setPage} />}
          {page === 'commercial' && <CommercialAnalysisPage rows={rows} onNavigate={setPage} />}
          {page === 'reports' && (
            <Suspense
              fallback={
                <p className="px-4 py-8 text-center text-sm text-muted-foreground sm:px-6">Loading reports…</p>
              }
            >
              <ReportsPage rows={rows} datasetName={datasetName} />
            </Suspense>
          )}
        </main>
      </div>
    </div>
  )
}
