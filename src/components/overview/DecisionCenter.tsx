import { useMemo } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RecommendationCard } from '@/components/summary/RecommendationCard'
import { generateInsights, type InsightTone } from '@/lib/analysis/insights'
import { generateRecommendations } from '@/lib/analysis/recommendations'
import type { SalesRecord } from '@/types/sales'

interface DecisionCenterProps {
  rows: SalesRecord[]
  forceExpanded?: boolean
}

const MAX_ALERTS = 4
const MAX_DECISIONS = 5

const toneRank: Record<InsightTone, number> = { critical: 0, warning: 1, positive: 2 }

const toneDotClass: Record<InsightTone, string> = {
  positive: 'bg-success',
  warning: 'bg-warning',
  critical: 'bg-destructive',
}

export function DecisionCenter({ rows, forceExpanded }: DecisionCenterProps) {
  const alerts = useMemo(
    () => [...generateInsights(rows)].sort((a, b) => toneRank[a.tone] - toneRank[b.tone]).slice(0, MAX_ALERTS),
    [rows],
  )
  const decisions = useMemo(() => generateRecommendations(rows).slice(0, MAX_DECISIONS), [rows])

  if (alerts.length === 0 && decisions.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="size-4 text-muted-foreground" />
          Decision Center
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {alerts.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Business Alerts
            </span>
            <ul className="flex flex-col gap-2">
              {alerts.map((alert) => (
                <li key={alert.id} className="flex items-start gap-2.5 text-sm text-foreground">
                  <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${toneDotClass[alert.tone]}`} />
                  <span>{alert.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {decisions.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Priority Decisions
            </span>
            <div className="flex flex-col gap-4">
              {decisions.map((decision) => (
                <RecommendationCard
                  key={decision.id}
                  recommendation={decision}
                  forceExpanded={forceExpanded}
                  className="border-b border-border pb-4 last:border-0 last:pb-0"
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
