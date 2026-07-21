import { useMemo } from 'react'
import { ListChecks } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RecommendationCard } from '@/components/summary/RecommendationCard'
import { generateRecommendations } from '@/lib/analysis/recommendations'
import type { SalesRecord } from '@/types/sales'

interface RecommendationsListProps {
  rows: SalesRecord[]
}

export function RecommendationsList({ rows }: RecommendationsListProps) {
  const recommendations = useMemo(() => generateRecommendations(rows), [rows])
  if (recommendations.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ListChecks className="size-4 text-muted-foreground" />
          Recommended Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {recommendations.map((recommendation) => (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            className="border-b border-border pb-4 last:border-0 last:pb-0"
          />
        ))}
      </CardContent>
    </Card>
  )
}
