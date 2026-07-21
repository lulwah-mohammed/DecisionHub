import { useMemo } from 'react'
import { RecommendationCard } from '@/components/summary/RecommendationCard'
import { generateRecommendations, type BusinessArea } from '@/lib/analysis/recommendations'
import type { SalesRecord } from '@/types/sales'

interface ModuleRecommendationsProps {
  rows: SalesRecord[]
  businessArea: BusinessArea
}

export function ModuleRecommendations({ rows, businessArea }: ModuleRecommendationsProps) {
  const recommendations = useMemo(
    () => generateRecommendations(rows).filter((recommendation) => recommendation.businessArea === businessArea),
    [rows, businessArea],
  )
  if (recommendations.length === 0) return null

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Recommendations</span>
      <div className="flex flex-col gap-4">
        {recommendations.map((recommendation) => (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            className="border-b border-border pb-4 last:border-0 last:pb-0"
          />
        ))}
      </div>
    </div>
  )
}
