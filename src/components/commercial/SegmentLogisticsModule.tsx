import { useMemo } from 'react'
import { Truck, Users } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ModuleRecommendations } from '@/components/commercial/ModuleRecommendations'
import { analyzeSegmentLogistics, type BreakdownRow } from '@/lib/analysis/segmentLogistics'
import { cn } from '@/lib/utils'
import { formatCompactCurrency, formatNumber, formatPercent } from '@/lib/utils/formatters'
import type { SalesRecord } from '@/types/sales'

interface SegmentLogisticsModuleProps {
  rows: SalesRecord[]
}

function BreakdownTable({ rows }: { rows: BreakdownRow[] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border text-xs text-muted-foreground uppercase">
          <th className="py-1.5 text-left font-medium">Name</th>
          <th className="py-1.5 text-right font-medium">Revenue</th>
          <th className="py-1.5 text-right font-medium">Margin</th>
          <th className="py-1.5 text-right font-medium">Orders</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name} className="border-b border-border last:border-0">
            <td className="py-1.5 text-foreground">{row.name}</td>
            <td className="py-1.5 text-right tabular-nums text-muted-foreground">
              {formatCompactCurrency(row.revenue)}
            </td>
            <td className={cn('py-1.5 text-right tabular-nums', row.margin < 0 ? 'text-destructive' : 'text-foreground')}>
              {formatPercent(row.margin)}
            </td>
            <td className="py-1.5 text-right tabular-nums text-muted-foreground">{formatNumber(row.orders)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function SegmentLogisticsModule({ rows }: SegmentLogisticsModuleProps) {
  const analysis = useMemo(() => analyzeSegmentLogistics(rows), [rows])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-foreground">Segment &amp; Logistics</h2>
        <p className="text-sm text-muted-foreground">Which customer segments and shipping methods perform best?</p>
      </div>
      {analysis ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-4 text-muted-foreground" />
                Segment Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <BreakdownTable rows={analysis.segments} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="size-4 text-muted-foreground" />
                Ship Mode Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <BreakdownTable rows={analysis.shipModes} />
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">No data available for segment or logistics analysis.</p>
          </CardContent>
        </Card>
      )}
      <ModuleRecommendations rows={rows} businessArea="Segment & Logistics" />
    </div>
  )
}
