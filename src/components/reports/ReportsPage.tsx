import { useRef } from 'react'
import { ExportButton } from '@/components/reports/ExportButton'
import { ReportDocument } from '@/components/reports/ReportDocument'
import type { SalesRecord } from '@/types/sales'

interface ReportsPageProps {
  rows: SalesRecord[]
  datasetName: string
}

export function ReportsPage({ rows, datasetName }: ReportsPageProps) {
  const reportRef = useRef<HTMLDivElement>(null)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold text-foreground">Executive Report</h1>
          <p className="text-sm text-muted-foreground">
            A complete, printable summary of Business Health, Decisions, and Commercial Analysis.
          </p>
        </div>
        <ExportButton targetRef={reportRef} datasetName={datasetName} />
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <ReportDocument ref={reportRef} rows={rows} datasetName={datasetName} />
      </div>
    </div>
  )
}
