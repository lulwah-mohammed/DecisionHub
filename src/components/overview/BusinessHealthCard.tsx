import { useMemo } from 'react'
import { Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { calculateBusinessHealth, type HealthStatus } from '@/lib/analysis/health'
import { cn } from '@/lib/utils'
import type { SalesRecord } from '@/types/sales'

interface BusinessHealthCardProps {
  rows: SalesRecord[]
}

const statusLabel: Record<HealthStatus, string> = {
  healthy: 'Healthy',
  'needs-attention': 'Needs Attention',
  critical: 'Critical',
}

const statusBadgeClass: Record<HealthStatus, string> = {
  healthy: 'bg-success/10 text-success',
  'needs-attention': 'bg-warning/10 text-[#8a5b14] dark:text-warning',
  critical: 'bg-destructive/10 text-[#c4000c] dark:text-destructive',
}

const statusBarClass: Record<HealthStatus, string> = {
  healthy: 'bg-success',
  'needs-attention': 'bg-warning',
  critical: 'bg-destructive',
}

export function BusinessHealthCard({ rows }: BusinessHealthCardProps) {
  const health = useMemo(() => calculateBusinessHealth(rows), [rows])
  const { score, status, dimensions } = health
  if (score === null || status === null) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-4 text-muted-foreground" />
          Business Health
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <span className="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
            {score}
          </span>
          <div className="flex flex-col gap-1">
            <span
              className={cn('w-fit rounded-full px-2 py-0.5 text-xs font-medium', statusBadgeClass[status])}
            >
              {statusLabel[status]}
            </span>
            <span className="text-xs text-muted-foreground">
              Composite of four equally-weighted dimensions
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {dimensions.map((dimension) => (
            <div key={dimension.key} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-foreground">{dimension.label}</span>
                <span className="text-sm font-semibold text-foreground tabular-nums">
                  {Math.round(dimension.score)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{dimension.question}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn('h-full rounded-full', statusBarClass[status])}
                  style={{ width: `${dimension.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
