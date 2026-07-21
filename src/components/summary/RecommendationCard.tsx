import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Recommendation, RecommendationPriority } from '@/lib/analysis/recommendations'

interface RecommendationCardProps {
  recommendation: Recommendation
  className?: string
  forceExpanded?: boolean
}

const priorityLabel: Record<RecommendationPriority, string> = {
  high: 'High priority',
  medium: 'Medium priority',
  low: 'Low priority',
}

const priorityBadgeVariant: Record<RecommendationPriority, 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
}

export function RecommendationCard({ recommendation, className, forceExpanded }: RecommendationCardProps) {
  const [expandedState, setExpanded] = useState(false)
  const expanded = forceExpanded || expandedState

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant={priorityBadgeVariant[recommendation.priority]}>
          {priorityLabel[recommendation.priority]}
        </Badge>
        <span className="text-xs font-medium text-muted-foreground">{recommendation.businessArea}</span>
      </div>
      <span className="text-sm font-semibold text-foreground">{recommendation.title}</span>
      <p className="text-sm text-muted-foreground">{recommendation.detail}</p>
      <p className="text-xs font-medium text-foreground/80">{recommendation.expectedOutcome}</p>
      {recommendation.explain.length > 0 && (
        <div>
          {!forceExpanded && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              Why?
              <ChevronDown className={cn('size-3 transition-transform', expanded && 'rotate-180')} />
            </button>
          )}
          {expanded && (
            <dl className="mt-2 flex flex-col gap-1 rounded-md bg-muted/50 p-2.5 text-xs">
              {recommendation.explain.map((item) => (
                <div key={item.label} className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">{item.label}</dt>
                  <dd className="font-medium text-foreground tabular-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}
    </div>
  )
}
